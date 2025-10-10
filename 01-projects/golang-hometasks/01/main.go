package main

import (
	"fmt"
	"net/http"
)

func handler(w http.ResponseWriter, _ *http.Request) {
	fmt.Fprintf(w, "%s", "hello world")
}

func main() {
	sv := http.Server{
		Addr: ":8080",
	}
	sv.ListenAndServe()
	//
}
