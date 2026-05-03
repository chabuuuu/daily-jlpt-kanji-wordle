package controllers

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"backend/database"
	"backend/models"

	"github.com/gin-gonic/gin"
	"github.com/google/generative-ai-go/genai"
	"google.golang.org/api/option"
)

type GenerateRequest struct {
	Level string `json:"level" binding:"required"`
	Mode  string `json:"mode" binding:"required"`
}

type GeminiResponse struct {
	Word    string `json:"word"`
	Kana    string `json:"kana"`
	Romaji  string `json:"romaji"`
	Meaning string `json:"meaning"`
	Example string `json:"example"`
}

func GenerateWordAI(c *gin.Context) {
	var req GenerateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	apiKey := os.Getenv("GEMINI_API_KEY")
	if apiKey == "" {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gemini API Key is not set"})
		return
	}

	ctx := context.Background()
	client, err := genai.NewClient(ctx, option.WithAPIKey(apiKey))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize Gemini client"})
		return
	}
	defer client.Close()

	model := client.GenerativeModel("gemini-2.5-flash")
	
	prompt := fmt.Sprintf(`Generate a daily JLPT %s challenge word for the %s mode in a Japanese learning game.
Mode 'kanji': generate a compound kanji word (Jukugo, 2 to 4 characters).
Mode 'kana': generate a vocabulary word suitable for %s level, can be hiragana or katakana.
Mode 'romaji': generate a basic vocabulary word suitable for %s.
Return ONLY a raw JSON object (do NOT wrap in markdown block) with these fields:
- "word": The target word.
- "kana": Reading in hiragana/katakana.
- "romaji": Romaji spelling.
- "meaning": English meaning.
- "example": A short, practical example sentence using the word.`, req.Level, req.Mode, req.Level, req.Level)

	resp, err := model.GenerateContent(ctx, genai.Text(prompt))
	if err != nil {
		log.Printf("Gemini generation error: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate content from AI"})
		return
	}

	if len(resp.Candidates) == 0 || len(resp.Candidates[0].Content.Parts) == 0 {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Empty response from Gemini"})
		return
	}

	part := resp.Candidates[0].Content.Parts[0]
	text, ok := part.(genai.Text)
	if !ok {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid response format from Gemini"})
		return
	}

	jsonStr := strings.TrimSpace(string(text))
	// Clean up potential markdown formatting if Gemini still adds it despite prompt
	jsonStr = strings.TrimPrefix(jsonStr, "```json")
	jsonStr = strings.TrimPrefix(jsonStr, "```")
	jsonStr = strings.TrimSuffix(jsonStr, "```")
	jsonStr = strings.TrimSpace(jsonStr)

	var aiData GeminiResponse
	if err := json.Unmarshal([]byte(jsonStr), &aiData); err != nil {
		log.Printf("Failed to parse JSON: %v, string was: %s", err, jsonStr)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to parse AI JSON response"})
		return
	}

	// Save to DB
	today := time.Now().Format("2006-01-02")
	newWord := models.DailyWord{
		Date:      today,
		JLPTLevel: req.Level,
		Mode:      req.Mode,
		Word:      aiData.Word,
		Kana:      aiData.Kana,
		Romaji:    aiData.Romaji,
		Meaning:   aiData.Meaning,
		Example:   aiData.Example,
	}

	// Upsert or Create based on Date, Level, Mode
	// Actually, just delete the old one for today if exists, or just use FirstOrCreate
	if err := database.DB.Where("date = ? AND jlpt_level = ? AND mode = ?", today, req.Level, req.Mode).Delete(&models.DailyWord{}).Error; err != nil {
		log.Printf("Failed to delete existing word: %v", err)
	}

	if err := database.DB.Create(&newWord).Error; err != nil {
		log.Printf("Database error: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save to database"})
		return
	}

	c.JSON(http.StatusOK, newWord)
}
