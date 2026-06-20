package com.ecom.productcatalog.config;


import com.ecom.productcatalog.model.Category;
import com.ecom.productcatalog.model.Product;
import com.ecom.productcatalog.repository.CategoryRepository;
import com.ecom.productcatalog.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public DataSeeder(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // clear all existing data
        productRepository.deleteAll();
        categoryRepository.deleteAll();

        // create Categories

        Category electronics = new Category();
        electronics.setName("Electronics");

        Category clothing = new Category();
        clothing.setName("Clothing");

        Category home = new Category();
        home.setName("Home and Kitchen");

        Category Hardware = new Category();
        Hardware.setName("Hardware");

//        Category electronics = new Category();
//        electronics.setName("electrical fittings");

        Category Plumbing = new Category();
        Plumbing.setName("plumbing");

        Category Paints = new Category();
        Paints.setName("paints and coatings");

        Category Sanitary = new Category();
        Sanitary.setName("sanitary ware");

        Category Tools = new Category();
        Tools.setName("Tools");

        Category Fasteners = new Category();
        Fasteners.setName("nuts and bolts");

        Category Flooring = new Category();
        Flooring.setName("flooring");

        Category Roofing = new Category();
        Roofing.setName("roofing");



        categoryRepository.saveAll(Arrays.asList(electronics, home
        , clothing,Hardware,Plumbing,Paints,Sanitary,Tools,Fasteners,Flooring,Roofing));

        // create products

        Product phone = new Product();
        phone.setName("SmartPhone");
        phone.setDescription("Latest model smartphone with amazing features");
        phone.setImageUrl("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9");
        phone.setPrice(99.99);
        phone.setCategory(electronics);

        Product Laptop = new Product();
        Laptop.setName("Laptop");
        Laptop.setDescription("High performance laptop for work and play");
        Laptop.setImageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8");
        Laptop.setPrice(199.99);
        Laptop.setCategory(electronics);

        Product jacket = new Product();
        jacket.setName("Winter jacket");
        jacket.setDescription("Warm and cozy jacket for Winter");
        jacket.setImageUrl("https://images.unsplash.com/photo-1603415526960-f7e0328c63b1");
        jacket.setPrice(29.99);
        jacket.setCategory(clothing);

        Product blender = new Product();
        blender.setName("Blender");
        blender.setDescription("High-speed blender for smoothies and more");
        blender.setImageUrl("https://images.unsplash.com/photo-1586201375761-83865001e31c");
        blender.setPrice(19.99);
        blender.setCategory(home);

        Product Refrigerator = new Product();
        Refrigerator.setName("Refrigerator");
        Refrigerator.setDescription("Store food and vegetables clean and fresh  and more");
        Refrigerator.setImageUrl("https://images.unsplash.com/photo-1584568694244-14fbdf83bd30");
        Refrigerator.setPrice(289.99);
        Refrigerator.setCategory(home);

        Product woodenDoor = new Product();
        woodenDoor.setName("Wooden Door");
        woodenDoor.setDescription("Premium quality wooden door for homes");
        woodenDoor.setImageUrl("https://images.unsplash.com/photo-1603415526960-f7e0328c63b1");
        woodenDoor.setPrice(999.99);
        woodenDoor.setCategory(Hardware);

        Product slidingWindow = new Product();
        slidingWindow.setName("Sliding Window");
        slidingWindow.setDescription("Aluminium sliding window with glass");
        slidingWindow.setImageUrl("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b");
        slidingWindow.setPrice(99.99);
        slidingWindow.setCategory(Hardware);

        Product switchBoard = new Product();
        switchBoard.setName("Switch Board");
        switchBoard.setDescription("Modular electrical switch board");
        switchBoard.setImageUrl("https://images.unsplash.com/photo-1520975922284-6c1b1f8f2c4c");
        switchBoard.setPrice(9.99);
        switchBoard.setCategory(electronics);

        Product ledBulb = new Product();
        ledBulb.setName("LED Bulb");
        ledBulb.setDescription("Energy efficient LED bulb");
        ledBulb.setImageUrl("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b");
        ledBulb.setPrice(1.99);
        ledBulb.setCategory(electronics);

        Product pvcPipe = new Product();
        pvcPipe.setName("PVC Pipe");
        pvcPipe.setDescription("Durable PVC water pipe");
        pvcPipe.setImageUrl("https://images.unsplash.com/photo-1590247813693-5541d1c609fd");
        pvcPipe.setPrice(9.99);
        pvcPipe.setCategory(Plumbing);

        Product waterTap = new Product();
        waterTap.setName("Water Tap");
        waterTap.setDescription("Stainless steel water tap");
        waterTap.setImageUrl("https://images.unsplash.com/photo-1585704032915-c3400ca199e7");
        waterTap.setPrice(1.99);
        waterTap.setCategory(Plumbing);

        Product wallPaint = new Product();
        wallPaint.setName("Wall Paint");
        wallPaint.setDescription("Interior wall paint with smooth finish");
        wallPaint.setImageUrl("https://images.unsplash.com/photo-1588854337115-1c67d9247e4d");
        wallPaint.setPrice(19.99);
        wallPaint.setCategory(Paints);

        Product primer = new Product();
        primer.setName("Wall Primer");
        primer.setDescription("Base primer for long-lasting paint");
        primer.setImageUrl("https://images.unsplash.com/photo-1600585154340-be6161a56a0c");
        primer.setPrice(8.99);
        primer.setCategory(Paints);

        Product washBasin = new Product();
        washBasin.setName("Wash Basin");
        washBasin.setDescription("Ceramic wash basin");
        washBasin.setImageUrl("https://images.unsplash.com/photo-1620626011761-996317b8d101");
        washBasin.setPrice(51.99);
        washBasin.setCategory(Sanitary);

        Product toiletSeat = new Product();
        toiletSeat.setName("Toilet Seat");
        toiletSeat.setDescription("Comfortable toilet seat cover");
        toiletSeat.setImageUrl("https://images.unsplash.com/photo-1584622781867-40f24c4c1b0f");
        toiletSeat.setPrice(29.99);
        toiletSeat.setCategory(Sanitary);

        Product hammer = new Product();
        hammer.setName("Hammer");
        hammer.setDescription("Heavy duty steel hammer");
        hammer.setImageUrl("https://images.unsplash.com/photo-1586864387789-628af9feed72");
        hammer.setPrice(1.99);
        hammer.setCategory(Tools);

        Product screwdriverSet = new Product();
        screwdriverSet.setName("Screwdriver Set");
        screwdriverSet.setDescription("Multi-purpose screwdriver set");
        screwdriverSet.setImageUrl("https://images.unsplash.com/photo-1581147036324-c1c8c7a2d3df");
        screwdriverSet.setPrice(5.99);
        screwdriverSet.setCategory(Tools);

        Product bolts = new Product();
        bolts.setName("Steel Bolts");
        bolts.setDescription("High strength steel bolts");
        bolts.setImageUrl("https://images.unsplash.com/photo-1610116306796-6fea9f4fae38");
        bolts.setPrice(1.99);
        bolts.setCategory(Fasteners);

        Product screws = new Product();
        screws.setName("Wood Screws");
        screws.setDescription("Rust-resistant wood screws");
        screws.setImageUrl("https://images.unsplash.com/photo-1597424216801-84d7e8c4a9f1");
        screws.setPrice(1.99);
        screws.setCategory(Fasteners);

        Product tiles = new Product();
        tiles.setName("Floor Tiles");
        tiles.setDescription("Anti-skid ceramic floor tiles");
        tiles.setImageUrl("https://images.unsplash.com/photo-1560185007-c5ca9d2c014d");
        tiles.setPrice(89.99);
        tiles.setCategory(Flooring);

        Product woodenFloor = new Product();
        woodenFloor.setName("Wooden Flooring");
        woodenFloor.setDescription("Premium wooden flooring");
        woodenFloor.setImageUrl("https://images.unsplash.com/photo-1505691938895-1758d7feb511");
        woodenFloor.setPrice(49.99);
        woodenFloor.setCategory(Flooring);

        Product roofingSheet = new Product();
        roofingSheet.setName("Roofing Sheet");
        roofingSheet.setDescription("Weather-resistant roofing sheet");
        roofingSheet.setImageUrl("https://images.unsplash.com/photo-1597002972822-5c8e9e3b5c0e");
        roofingSheet.setPrice(89.99);
        roofingSheet.setCategory(Roofing);

        Product roofTile = new Product();
        roofTile.setName("Roof Tile");
        roofTile.setDescription("Clay roof tiles for houses");
        roofTile.setImageUrl("https://images.unsplash.com/photo-1590674899484-d5640e854abe");
        roofTile.setPrice(59.99);
        roofTile.setCategory(Roofing);

        productRepository.saveAll(Arrays.asList(phone, Laptop, jacket, blender,Refrigerator,switchBoard,ledBulb,
                pvcPipe,waterTap,wallPaint,washBasin,toiletSeat,primer,roofTile,tiles,hammer,screws,screwdriverSet,
                bolts,roofingSheet,woodenFloor));

    }
}
