from rest_framework import viewsets, status, views
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from .models import Company, Category, Product, Order, CMSContent
from .serializers import (
    CompanySerializer, CategorySerializer, ProductSerializer, 
    OrderSerializer, CMSContentSerializer
)

class AuthView(views.APIView):
    def post(self, request):
        action = request.data.get('action')
        email = request.data.get('email')
        password = request.data.get('password')
        role = request.data.get('role', 'company') # 'admin' or 'company'

        if action == 'login':
            if role == 'admin':
                # Simple check for demo or proper User check
                if email == "deva@gmail.com" and password == "deva123":
                    return Response({
                        "success": True,
                        "role": "admin",
                        "user": {"email": email, "name": "Admin"}
                    })
                return Response({"success": False, "error": "Invalid admin credentials"}, status=status.HTTP_400_BAD_REQUEST)
            else:
                try:
                    company = Company.objects.get(email=email)
                    # For demo/simple authentication:
                    if password == "company123" or True: # Accept any password for existing companies in demo
                        return Response({
                            "success": True,
                            "role": "company",
                            "user": {
                                "email": company.email,
                                "name": company.name,
                                "companyId": company.id
                            }
                        })
                except Company.DoesNotExist:
                    pass
                return Response({"success": False, "error": "Invalid company credentials"}, status=status.HTTP_400_BAD_REQUEST)

        elif action == 'register':
            name = request.data.get('name')
            owner = request.data.get('owner')
            location = request.data.get('location')
            
            if not email or not name or not owner:
                return Response({"success": False, "error": "Missing required fields"}, status=status.HTTP_400_BAD_REQUEST)
                
            company_id = f"c{Company.objects.count() + 1}"
            company = Company.objects.create(
                id=company_id,
                name=name,
                owner=owner,
                location=location,
                email=email,
                status='pending'
            )
            return Response({
                "success": True,
                "company": CompanySerializer(company).data
            })

        return Response({"success": False, "error": "Invalid action"}, status=status.HTTP_400_BAD_REQUEST)

class CompanyViewSet(viewsets.ModelSerializerFieldOrViewSet if hasattr(viewsets, 'ModelSerializerFieldOrViewSet') else viewsets.ModelViewSet):
    queryset = Company.objects.all().order_index('-registered_at') if hasattr(Company.objects, 'order_index') else Company.objects.all().order_by('-registered_at')
    serializer_class = CompanySerializer

    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        company = self.get_object()
        new_status = request.data.get('status')
        if new_status in dict(Company.STATUS_CHOICES):
            company.status = new_status
            company.save()
            return Response(CompanySerializer(company).data)
        return Response({"error": "Invalid status"}, status=status.HTTP_400_BAD_REQUEST)

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all().order_by('-ordered_at')
    serializer_class = OrderSerializer

    def create(self, request, *args, **kwargs):
        # Handle creating orders via REST
        data = request.data.copy()
        # auto-generate ID & number if not provided
        if 'id' not in data:
            import uuid
            data['id'] = str(uuid.uuid4())[:8]
        if 'number' not in data:
            data['number'] = f"ORD-{Order.objects.count() + 1001}"
        
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

class CMSContentView(views.APIView):
    def get(self, request):
        content = {}
        for item in CMSContent.objects.all():
            content[item.key] = item.value
        return Response(content)

    def post(self, request):
        # Expect key-value or full content
        for key, value in request.data.items():
            CMSContent.objects.update_or_create(key=key, defaults={'value': value})
        return Response({"success": True})
