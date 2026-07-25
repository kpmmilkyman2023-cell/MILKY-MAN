from django.core.management.base import BaseCommand
from api.models import Company, Category, Product, ProductVariant, CMSContent, Order, OrderItem
import datetime

class Command(BaseCommand):
    help = 'Seeds initial data for Categories, Products, Companies, and CMSContent'

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding data...")

        # 1. CMS Content
        cms_data = {
            "home": {
                "heroTitle": "Milky Man\nTouch",
                "heroSubtitle": "Fresh Every Morning",
                "heroDescription": "Get milk, ghee, paneer, curd and daily dairy essentials delivered to your doorstep. Pure, farm-fresh and always on time.",
                "promoBadge": "100% Vegetarian",
                "buttonTextPrimary": "Get Started",
                "buttonTextSecondary": "Order Now"
            },
            "about": {
                "title": "About D+ Milky Man",
                "subtitle": "Purity & Trust Since 1998",
                "storyTitle": "Our Pure Journey",
                "storyContent": "Starting from a small family dairy farm, D+ Milky Man has grown into a state-of-the-art cooperative supplying premium dairy products to hundreds of retail stores. We believe in preserving natural goodness without any artificial additives or preservatives.",
                "values": [
                    {
                        "title": "100% Pure Sourcing",
                        "description": "Directly sourced from grass-fed cattle with zero adulteration."
                    },
                    {
                        "title": "Hygienic Packaging",
                        "description": "Untouched by human hands during pasteurization and bottling."
                    },
                    {
                        "title": "Express Logistics",
                        "description": "Ensuring delivery before 7:00 AM every single day."
                    }
                ]
            },
            "productsPage": {
                "title": "Our Premium Dairy Range",
                "description": "Sourced fresh from clean, local farms and processed with advanced quality control measures."
            },
            "plants": {
                "title": "State-Of-The-Art Processing Plants",
                "description": "Our processing units combine traditional care with cutting-edge technology to maintain nutrition and freshness.",
                "facilities": [
                    {
                        "name": "Central Pasteurization Plant",
                        "location": "Thane, Maharashtra",
                        "capacity": "50,000 Liters / Day",
                        "image": "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=800"
                    },
                    {
                        "name": "Western Pune Bottling & Cold Storage",
                        "location": "Hadapsar, Pune",
                        "capacity": "35,000 Liters / Day",
                        "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
                    }
                ]
            },
            "distributors": {
                "title": "Join D+ Milky Man Network",
                "description": "Partner with India's fastest-growing dairy delivery service. Benefit from robust supply chains and great margins.",
                "benefits": [
                    "Guaranteed early morning daily delivery",
                    "Competitive profit margins & cashbacks",
                    "Comprehensive marketing & branding support",
                    "User-friendly distributor portal for order management"
                ]
            },
            "contact": {
                "title": "Connect With Us",
                "description": "Interested in partnership or have customer feedback? Reach out to us, and we will get back to you immediately.",
                "address": "D+ Milky Man Headquarters, Nariman Point, Mumbai, MH - 400021",
                "phone": "+91 22 8888 9999",
                "email": "customercare@milkyman.in"
            }
        }

        for key, val in cms_data.items():
            CMSContent.objects.update_or_create(key=key, defaults={'value': val})
        self.stdout.write("CMS Content seeded.")

        # 2. Companies
        companies_data = [
            {"id": "c1", "name": "FreshMart Retail", "owner": "Rajesh Kumar", "location": "Mumbai, MH", "email": "raj@freshmart.in", "status": "approved"},
            {"id": "c2", "name": "Green Valley Stores", "owner": "Anita Sharma", "location": "Pune, MH", "email": "anita@greenvalley.in", "status": "pending"},
            {"id": "c3", "name": "DailyNeeds Hub", "owner": "Suresh Patel", "location": "Ahmedabad, GJ", "email": "suresh@dailyneeds.in", "status": "approved"},
            {"id": "c4", "name": "MetroBazaar", "owner": "Priya Nair", "location": "Bangalore, KA", "email": "priya@metrobazaar.in", "status": "inactive"},
            {"id": "c5", "name": "Sunrise Provisions", "owner": "Vikram Singh", "location": "Delhi, DL", "email": "vikram@sunrise.in", "status": "rejected"},
            {"id": "c6", "name": "Urban Grocers", "owner": "Meera Iyer", "location": "Chennai, TN", "email": "meera@urbangrocers.in", "status": "approved"},
            {"id": "c7", "name": "QuickCart Express", "owner": "Amit Verma", "location": "Hyderabad, TS", "email": "amit@quickcart.in", "status": "pending"},
        ]

        for c_data in companies_data:
            Company.objects.update_or_create(id=c_data['id'], defaults=c_data)
        self.stdout.write("Companies seeded.")

        # 3. Categories
        categories_data = [
            {"id": "cat1", "name": "Milk", "description": "Fresh pasteurised milk", "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800"},
            {"id": "cat2", "name": "Ghee", "description": "Pure cow ghee", "image": "https://images.unsplash.com/photo-1589733901241-5e5148e88bb5?auto=format&fit=crop&q=80&w=800"},
            {"id": "cat3", "name": "Butter", "description": "Creamy dairy butter", "image": "https://images.unsplash.com/photo-1589733901241-5e5148e88bb5?auto=format&fit=crop&q=80&w=800"},
            {"id": "cat4", "name": "Curd & Yogurt", "description": "Thick curd varieties", "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800"},
            {"id": "cat5", "name": "Paneer", "description": "Fresh cottage cheese", "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800"},
        ]

        for cat_data in categories_data:
            Category.objects.update_or_create(id=cat_data['id'], defaults=cat_data)
        self.stdout.write("Categories seeded.")

        # 4. Products and variants
        products_data = [
            {
                "id": "p1", "name": "Full Cream Milk", "categoryId": "cat1", "description": "Rich & pure pasteurised full cream milk",
                "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800", "stock": 240, "active": True,
                "variants": [{"qty": "500 ml", "price": 32}, {"qty": "1 L", "price": 62}]
            },
            {
                "id": "p2", "name": "Toned Milk", "categoryId": "cat1", "description": "Goodness of milk everyday",
                "image": "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=800", "stock": 320, "active": True,
                "variants": [{"qty": "500 ml", "price": 27}, {"qty": "1 L", "price": 52}]
            },
            {
                "id": "p3", "name": "Double Toned Milk", "categoryId": "cat1", "description": "Low fat, high nutrition",
                "image": "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=800", "stock": 180, "active": True,
                "variants": [{"qty": "1 L", "price": 48}]
            },
            {
                "id": "p4", "name": "Standardised Milk", "categoryId": "cat1", "description": "Balanced fat content",
                "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800", "stock": 200, "active": True,
                "variants": [{"qty": "1 L", "price": 58}]
            },
            {
                "id": "p5", "name": "Pure Cow Ghee", "categoryId": "cat2", "description": "Rich aroma pure & natural",
                "image": "https://images.unsplash.com/photo-1589733901241-5e5148e88bb5?auto=format&fit=crop&q=80&w=800", "stock": 90, "active": True,
                "variants": [{"qty": "500 ml", "price": 340}, {"qty": "1 L", "price": 660}]
            },
            {
                "id": "p6", "name": "A2 Ghee", "categoryId": "cat2", "description": "Premium A2 cow ghee",
                "image": "https://images.unsplash.com/photo-1589733901241-5e5148e88bb5?auto=format&fit=crop&q=80&w=800", "stock": 45, "active": True,
                "variants": [{"qty": "500 ml", "price": 720}]
            },
            {
                "id": "p7", "name": "White Butter", "categoryId": "cat3", "description": "Fresh churned white butter",
                "image": "https://images.unsplash.com/photo-1589733901241-5e5148e88bb5?auto=format&fit=crop&q=80&w=800", "stock": 120, "active": True,
                "variants": [{"qty": "200 g", "price": 90}, {"qty": "500 g", "price": 210}]
            },
            {
                "id": "p8", "name": "Salted Butter", "categoryId": "cat3", "description": "Table butter",
                "image": "https://images.unsplash.com/photo-1589733901241-5e5148e88bb5?auto=format&fit=crop&q=80&w=800", "stock": 150, "active": True,
                "variants": [{"qty": "100 g", "price": 55}]
            },
            {
                "id": "p9", "name": "Thick Curd", "categoryId": "cat4", "description": "Thick & creamy dahi",
                "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800", "stock": 210, "active": True,
                "variants": [{"qty": "200 g", "price": 25}, {"qty": "400 g", "price": 45}]
            },
            {
                "id": "p10", "name": "Greek Yogurt", "categoryId": "cat4", "description": "Protein rich Greek style",
                "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800", "stock": 80, "active": True,
                "variants": [{"qty": "100 g", "price": 40}]
            },
            {
                "id": "p11", "name": "Lassi", "categoryId": "cat4", "description": "Sweet traditional lassi",
                "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800", "stock": 160, "active": True,
                "variants": [{"qty": "200 ml", "price": 20}]
            },
            {
                "id": "p12", "name": "Fresh Paneer", "categoryId": "cat5", "description": "Soft & fresh made from pure milk",
                "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800", "stock": 100, "active": True,
                "variants": [{"qty": "200 g", "price": 85}, {"qty": "500 g", "price": 200}]
            }
        ]

        for p_data in products_data:
            cat = Category.objects.get(id=p_data['categoryId'])
            product, created = Product.objects.update_or_create(
                id=p_data['id'],
                defaults={
                    "name": p_data['name'],
                    "category": cat,
                    "description": p_data['description'],
                    "image": p_data['image'],
                    "stock": p_data['stock'],
                    "active": p_data['active']
                }
            )
            # Recreate variants
            product.variants.all().delete()
            for v in p_data['variants']:
                ProductVariant.objects.create(product=product, qty=v['qty'], price=v['price'])

        self.stdout.write("Products and Variants seeded.")

        # 5. Orders (Sample)
        order_data = [
            {
                "id": "o1", "number": "ORD-1001", "companyId": "c1", "amount": 1280.00, "status": "delivered", "payment": "paid",
                "items": [
                    {"productId": "p1", "productName": "Full Cream Milk", "qty": 10, "price": 62.00},
                    {"productId": "p5", "productName": "Pure Cow Ghee", "qty": 1, "price": 660.00}
                ]
            },
            {
                "id": "o2", "number": "ORD-1002", "companyId": "c3", "amount": 425.00, "status": "confirmed", "payment": "unpaid",
                "items": [
                    {"productId": "p12", "productName": "Fresh Paneer", "qty": 5, "price": 85.00}
                ]
            }
        ]

        for o in order_data:
            comp = Company.objects.get(id=o['companyId'])
            order, created = Order.objects.update_or_create(
                id=o['id'],
                defaults={
                    "number": o['number'],
                    "company": comp,
                    "amount": o['amount'],
                    "status": o['status'],
                    "payment": o['payment']
                }
            )
            order.items.all().delete()
            for item in o['items']:
                prod = Product.objects.filter(id=item['productId']).first()
                OrderItem.objects.create(
                    order=order,
                    product=prod,
                    product_name=item['productName'],
                    qty=item['qty'],
                    price=item['price']
                )

        self.stdout.write("Orders seeded.")
        self.stdout.write(self.style.SUCCESS("Database seeding completed successfully!"))
