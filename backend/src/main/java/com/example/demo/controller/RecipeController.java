package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api")
public class RecipeController {

    private final String MEAL_API =
            "https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata";

    @GetMapping("/recipe")
    public Object getRecipe() {
        RestTemplate restTemplate = new RestTemplate();
        return restTemplate.getForObject(MEAL_API, Object.class);
        
    }
}
