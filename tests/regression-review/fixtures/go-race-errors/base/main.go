package main

import (
	"log"

	"example.com/svc/config"
)

func main() {
	cfg, err := config.Load("/etc/svc/config.json")
	if err != nil {
		log.Fatal(err)
	}
	serve(cfg)
}
