# pos/views/admin_stats.py

from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet, ReadOnlyModelViewSet
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count
from django.db.models.functions import TruncDate
from datetime import timedelta
from django.utils import timezone

from ..models import Transaction, User, Product
from ..serializers.admin import UserSerializer, ProductSerializer, TransactionSerializer
from ..permissions import IsAdminUserRole



class AdminStatsView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUserRole]

    def get(self, request):
        today = timezone.now()
        last_30_days = today - timedelta(days=30)

        transactions = Transaction.objects.filter(
            transaction_date__gte=last_30_days
        )

        daily_sales = (
            transactions
            .annotate(date=TruncDate("transaction_date"))
            .values("date")
            .annotate(total=Sum("total"))
            .order_by("date")
        )

        total_sales = transactions.aggregate(
            total=Sum("total")
        )["total"] or 0

        total_transactions = transactions.count()

        total_users = User.objects.count()

        return Response({
            "total_sales": total_sales,
            "total_transactions": total_transactions,
            "total_users": total_users,
            "daily_sales": daily_sales
        })


class UserViewSet(ModelViewSet):
    queryset = User.objects.all().order_by("-created_at")
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, IsAdminUserRole]


class ProductViewSet(ModelViewSet):
    queryset = Product.objects.all().order_by("-created_at")
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated, IsAdminUserRole]


class TransactionViewSet(ReadOnlyModelViewSet):
    queryset = Transaction.objects.all().order_by("-transaction_date")
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated, IsAdminUserRole]