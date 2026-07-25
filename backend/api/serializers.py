from rest_framework import serializers
from .models import Company, Category, Product, ProductVariant, Order, OrderItem, CMSContent

class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = '__all__'

class CategorySerializer(serializers.ModelSerializer):
    productCount = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'image', 'active', 'productCount']

    def get_productCount(self, obj):
        return obj.products.count()

class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ['qty', 'price']

class ProductSerializer(serializers.ModelSerializer):
    variants = ProductVariantSerializer(many=True)
    categoryId = serializers.CharField(source='category.id')

    class Meta:
        model = Product
        fields = ['id', 'name', 'categoryId', 'description', 'image', 'variants', 'stock', 'active']

    def create(self, validated_data):
        variants_data = validated_data.pop('variants', [])
        category_id = validated_data.pop('category')['id']
        category = Category.objects.get(id=category_id)
        product = Product.objects.create(category=category, **validated_data)
        for variant_data in variants_data:
            ProductVariant.objects.create(product=product, **variant_data)
        return product

    def update(self, instance, validated_data):
        variants_data = validated_data.pop('variants', None)
        category_data = validated_data.pop('category', None)
        
        if category_data:
            instance.category = Category.objects.get(id=category_data['id'])
            
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if variants_data is not None:
            instance.variants.all().delete()
            for variant_data in variants_data:
                ProductVariant.objects.create(product=instance, **variant_data)
        return instance

class OrderItemSerializer(serializers.ModelSerializer):
    productId = serializers.CharField(source='product.id', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['productId', 'productName', 'qty', 'price']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    companyId = serializers.CharField(source='company.id')
    companyName = serializers.CharField(source='company.name', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'number', 'companyId', 'companyName', 'items', 'amount', 'orderedAt', 'status', 'payment']
        # orderedAt maps to ordered_at in python but let's define field mappings or read_only fields
        read_only_fields = ['orderedAt']

    # Map database fields to camelCase for the frontend
    orderedAt = serializers.DateTimeField(source='ordered_at', read_only=True)

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        company_id = validated_data.pop('company')['id']
        company = Company.objects.get(id=company_id)
        order = Order.objects.create(company=company, **validated_data)
        for item_data in items_data:
            OrderItem.objects.create(order=order, **item_data)
        return order

class CMSContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CMSContent
        fields = '__all__'
