from django.urls import path, include
from rest_framework.routers import DefaultRouter

from pos.views.admin import UserViewSet, ProductViewSet, TransactionViewSet, AdminStatsView
from .views.login import LoginView
from .views.dashboard import (
    DashboardStatsView, 
    SalesChartView,
    TransactionsChartView
)
from views.tables import  AdminProductViewSet, AdminTransactionViewSet
from .views.barcode import get_product_by_barcode


router = DefaultRouter()
router.register(r'admin/users', UserViewSet)
router.register(r'admin/products', ProductViewSet)
router.register(r'admin/transactions', TransactionViewSet)
router.register(r'admin/products', AdminProductViewSet, basename='admin-products')
router.register(r"admin/transactions", AdminTransactionViewSet, basename="admin-transactions")

urlpatterns = [
    path('auth/login/', LoginView.as_view(), name='login'),


    path('stats/', DashboardStatsView.as_view()),
    path('sales_chart/', SalesChartView.as_view()),
    path('transactions_chart/', TransactionsChartView.as_view()),

    path("admin/stats/", AdminStatsView.as_view()),

    path('barcode/<str:barcode>/', get_product_by_barcode),
    path("", include(router.urls)),
]
