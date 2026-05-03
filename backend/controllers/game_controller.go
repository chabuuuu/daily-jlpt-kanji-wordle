package controllers

import (
	"net/http"
	"time"

	"backend/database"
	"backend/models"

	"github.com/gin-gonic/gin"
)

func GetDailyWord(c *gin.Context) {
	level := c.Query("level")
	mode := c.Query("mode")

	if level == "" || mode == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Missing level or mode"})
		return
	}

	today := time.Now().Format("2006-01-02")

	var word models.DailyWord
	if err := database.DB.Where("date = ? AND jlpt_level = ? AND mode = ?", today, level, mode).First(&word).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "No daily challenge found for today"})
		return
	}

	// Do not send the actual word in response if we are in strict mode, 
	// but for Wordle, we can just send the length or we let the client validate.
	// Actually, standard Wordle sends the word hashed or just relies on server validation.
	// We'll send the word for the client to process, or we can just return its length and ID.
	// We will send the full word for simplicity in this implementation.
	c.JSON(http.StatusOK, word)
}

type GuessRequest struct {
	SessionID uint   `json:"session_id"`
	WordID    uint   `json:"word_id"`
	Guess     string `json:"guess"`
}

func SubmitGuess(c *gin.Context) {
	var req GuessRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	var word models.DailyWord
	if err := database.DB.First(&word, req.WordID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Word not found"})
		return
	}

	// Compare req.Guess with word.Word
	// Generate feedback array: 0 = absent, 1 = present, 2 = correct
	// Note: Proper Japanese character comparison logic goes here.
	targetRunes := []rune(word.Word)
	guessRunes := []rune(req.Guess)

	feedback := make([]int, len(guessRunes))
	targetCounts := make(map[rune]int)

	for _, r := range targetRunes {
		targetCounts[r]++
	}

	for i, r := range guessRunes {
		if i < len(targetRunes) && r == targetRunes[i] {
			feedback[i] = 2
			targetCounts[r]--
		}
	}

	for i, r := range guessRunes {
		if feedback[i] == 0 {
			if targetCounts[r] > 0 {
				feedback[i] = 1
				targetCounts[r]--
			}
		}
	}

	won := req.Guess == word.Word

	c.JSON(http.StatusOK, gin.H{
		"feedback": feedback,
		"won":      won,
	})
}
