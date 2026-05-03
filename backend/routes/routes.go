package routes

import (
	"backend/controllers"
	"backend/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	api := r.Group("/api")

	auth := api.Group("/auth")
	{
		auth.POST("/google", controllers.GoogleLogin)
		auth.POST("/admin", controllers.AdminLogin)
		auth.POST("/register", controllers.Register)
		auth.POST("/login", controllers.Login)
	}

	game := api.Group("/game")
	game.Use(middleware.AuthMiddleware())
	{
		game.GET("/daily", controllers.GetDailyWord)
		game.POST("/guess", controllers.SubmitGuess)
	}

	user := api.Group("/user")
	user.Use(middleware.AuthMiddleware())
	{
		user.GET("/profile", controllers.GetUserProfile)
		user.GET("/flashcards", controllers.GetFlashcards)
		user.GET("/leaderboard", controllers.GetLeaderboard)
	}

	admin := api.Group("/admin")
	// Middleware for admin auth could be added here
	{
		admin.POST("/generate", controllers.GenerateWordAI)
	}
}
