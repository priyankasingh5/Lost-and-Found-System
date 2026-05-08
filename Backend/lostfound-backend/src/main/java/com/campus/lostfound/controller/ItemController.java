package com.campus.lostfound.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.campus.lostfound.model.Item;
import com.campus.lostfound.service.ItemService;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin("*")
public class ItemController {

    @Autowired
    private ItemService itemService;

    @PostMapping("/report")
    public Item report(@RequestBody Item item) {
        return itemService.reportItem(item);
    }

    @GetMapping("/lost")
    public List<Item> lostItems() {
        return itemService.getLostItems();
    }

    @GetMapping("/found")
    public List<Item> foundItems() {
        return itemService.getFoundItems();
    }
}