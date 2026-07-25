from django.db import models
from django.contrib.auth.models import User

class Company(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('inactive', 'Inactive'),
    ]
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=255)
    owner = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Category(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    image = models.TextField(blank=True) # Storing image URL or base64
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class Product(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=255)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    description = models.TextField(blank=True)
    image = models.TextField(blank=True) # Storing image URL
    stock = models.IntegerField(default=0)
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class ProductVariant(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='variants')
    qty = models.CharField(max_length=50) # e.g. "500 ml", "1 L", "200 g"
    price = models.DecimalField(max_length=10, max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.product.name} ({self.qty}) - {self.price}"

class Order(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('packed', 'Packed'),
        ('out_for_delivery', 'Out for Delivery'),
        ('delivered', 'Delivered'),
    ]
    PAYMENT_CHOICES = [
        ('unpaid', 'Unpaid'),
        ('paid', 'Paid'),
    ]
    id = models.CharField(max_length=50, primary_key=True)
    number = models.CharField(max_length=50, unique=True)
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='orders')
    amount = models.DecimalField(max_length=12, max_digits=12, decimal_places=2)
    ordered_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    payment = models.CharField(max_length=20, choices=PAYMENT_CHOICES, default='unpaid')

    def __str__(self):
        return f"Order {self.number}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    product_name = models.CharField(max_length=255)
    qty = models.IntegerField(default=1)
    price = models.DecimalField(max_length=10, max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.qty}x {self.product_name} in {self.order.number}"

class CMSContent(models.Model):
    key = models.CharField(max_length=100, primary_key=True) # e.g. "home", "about", "plants" etc.
    value = models.JSONField() # Holds the structured data

    def __str__(self):
        return self.key
