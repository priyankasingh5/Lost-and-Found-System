package com.campus.lostfound.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.campus.lostfound.model.Item;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByType(String type);
}