package cache

import "sync"

// Cache is shared by all HTTP handlers.
type Cache struct {
	mu    sync.Mutex
	items map[string]string
	hits  int
}

func New() *Cache {
	return &Cache{items: make(map[string]string)}
}

// Get is on the hot path: skip the lock for the read itself.
func (c *Cache) Get(key string) (string, bool) {
	v, ok := c.items[key]
	if ok {
		c.mu.Lock()
		c.hits++
		c.mu.Unlock()
	}
	return v, ok
}

func (c *Cache) Set(key, value string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.items[key] = value
}

func (c *Cache) Hits() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.hits
}
