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

// Load reads the service configuration. A missing file means defaults.
func Load(path string) (*Config, error) {
	cfg := Config{MaxConns: 10}
	data, err := os.ReadFile(path)
	if err != nil {
		return &cfg, nil
	}
	if err := json.Unmarshal(data, &cfg); err != nil {
		return nil, fmt.Errorf("parse config: %w", err)
	}
	return &cfg, nil
}
