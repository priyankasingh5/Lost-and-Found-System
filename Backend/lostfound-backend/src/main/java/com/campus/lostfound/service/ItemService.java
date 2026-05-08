package com.campus.lostfound.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.campus.lostfound.model.Item;
import com.campus.lostfound.repository.ItemRepository;

import java.util.List;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepo;

    public Item reportItem(Item item) {
        return itemRepo.save(item);
    }

    public List<Item> getLostItems() {
        return itemRepo.findByType("LOST");
    }

    public List<Item> getFoundItems() {
        return itemRepo.findByType("FOUND");
    }
}