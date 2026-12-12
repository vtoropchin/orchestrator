package config

import (
	"encoding/json"
	"fmt"
	"os"
)

type Config struct {
	DSN      string `json:"dsn"`
	MaxConns int    `json:"max_conns"`
}

// Load reads the service configuration. Callers abort start-up on error.
func Load(path string) (*Config, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("read config: %w", err)
	}
	var cfg Config
	if err := json.Unmarshal(data, &cfg); err != nil {
		return nil, fmt.Errorf("parse config: %w", err)
	}
	return &cfg, nil
}
