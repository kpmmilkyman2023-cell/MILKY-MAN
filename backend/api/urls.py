from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CompanyViewSet, CategoryViewSet, ProductViewSet, OrderViewSet, AuthView, CMSContentView

router = DefaultRouter()
router.register(r'companies', CompanyViewSet, basename='company')
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'orders', OrderViewSet, basename='order')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/', AuthView.as_view(), name='auth'),
    path('cms/', CMSContentView.as_view(), name='cms'),
]
