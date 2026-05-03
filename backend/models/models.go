package models

import (
	"time"

	"gorm.io/gorm"
)

type User struct {
	ID        uint      `gorm:"primarykey" json:"id"`
	GoogleID  string    `gorm:"uniqueIndex" json:"google_id"`
	Name      string    `json:"name"`
	Email        string    `gorm:"uniqueIndex" json:"email"`
	PasswordHash string    `json:"-"` // Omit from JSON responses
	Streak       int       `json:"streak"`
	BestTime  int       `json:"best_time"` // in seconds
	Role      string    `json:"role"`      // "user" or "admin"
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type DailyWord struct {
	ID        uint      `gorm:"primarykey" json:"id"`
	Date      string    `gorm:"uniqueIndex:idx_date_level_mode" json:"date"`       // YYYY-MM-DD
	JLPTLevel string    `gorm:"uniqueIndex:idx_date_level_mode" json:"jlpt_level"` // N5, N4, N3, N2, N1
	Mode      string    `gorm:"uniqueIndex:idx_date_level_mode" json:"mode"`       // kanji, kana, romaji
	Word      string    `json:"word"`                                              // The target word (e.g. 勉強)
	Kana      string    `json:"kana"`                                              // The reading (e.g. べんきょう)
	Romaji    string    `json:"romaji"`                                            // Romaji (e.g. benkyou)
	Meaning   string    `json:"meaning"`                                           // English/Vietnamese meaning
	Example   string    `json:"example"`                                           // Example sentence
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type GameSession struct {
	ID          uint      `gorm:"primarykey" json:"id"`
	UserID      uint      `gorm:"index" json:"user_id"`
	DailyWordID uint      `gorm:"index" json:"daily_word_id"`
	Status      string    `json:"status"` // "playing", "won", "lost"
	Guesses     string    `json:"guesses"` // JSON serialized array of guesses
	StartedAt   time.Time `json:"started_at"`
	CompletedAt time.Time `json:"completed_at"`
}

type Flashcard struct {
	ID          uint      `gorm:"primarykey" json:"id"`
	UserID      uint      `gorm:"index" json:"user_id"`
	DailyWordID uint      `gorm:"index" json:"daily_word_id"`
	NextReview  time.Time `json:"next_review"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

func Migrate(db *gorm.DB) {
	if db != nil {
		db.AutoMigrate(&User{}, &DailyWord{}, &GameSession{}, &Flashcard{})
	}
}
