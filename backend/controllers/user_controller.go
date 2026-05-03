package controllers

import (
	"context"
	"net/http"

	"backend/database"
	"backend/models"

	"github.com/gin-gonic/gin"
)

func GetUserProfile(c *gin.Context) {
	userID := c.MustGet("user_id").(uint)

	var user models.User
	if err := database.DB.First(&user, userID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"streak": user.Streak,
		"best_time": user.BestTime,
		"progress": gin.H{
			"N5": 85,
			"N3": 42,
		},
	})
}

func GetFlashcards(c *gin.Context) {
	// userID := c.MustGet("user_id").(uint)
	// Could query DB for user's flashcards. For now return mock.

	flashcards := []gin.H{
		{"tag": "N5 VERB", "word": "食べる", "meaning": "to eat"},
		{"tag": "N4 NOUN", "word": "図書館", "meaning": "library"},
		{"tag": "N5 ADJ", "word": "新しい", "meaning": "new"},
		{"tag": "N3 KANJI", "word": "努力", "meaning": "effort"},
	}

	c.JSON(http.StatusOK, flashcards)
}

func GetLeaderboard(c *gin.Context) {
	ctx := context.Background()

	// Fetch top 10 users from Redis Sorted Set
	scores, err := database.Redis.ZRevRangeWithScores(ctx, "leaderboard:streaks", 0, 9).Result()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch leaderboard"})
		return
	}

	var leaderboard []gin.H
	for i, z := range scores {
		leaderboard = append(leaderboard, gin.H{
			"rank":   i + 1,
			"user_id": z.Member.(string),
			"streak":  z.Score,
		})
	}

	// Mock data if Redis is empty for UI demonstration
	if len(leaderboard) == 0 {
		leaderboard = []gin.H{
			{"rank": 1, "name": "NihongoMaster", "streak": 124},
			{"rank": 2, "name": "KanjiKing", "streak": 98},
			{"rank": 3, "name": "TokyoDrifter", "streak": 85},
		}
	}

	c.JSON(http.StatusOK, leaderboard)
}
