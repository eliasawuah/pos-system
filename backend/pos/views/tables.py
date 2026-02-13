from rest_framework import viewsets, filters, permissions
from django_filters.rest_framework import DjangoFilterBackend
from ..models import Product, Transaction
from ..serializers.tables import ProductSerializer, TransactionSerializer
from ..pagination import StandardResultsSetPagination


class IsAdminUserPermission(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff


class AdminProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    pagination_class = StandardResultsSetPagination
    permission_classes = [IsAdminUserPermission]

    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter
    ]

    search_fields = ['name']
    ordering_fields = ['name', 'price', 'stock']

    def get_queryset(self):
        queryset = super().get_queryset()

        # Custom sorting from frontend
        sort_field = self.request.query_params.get('sort')
        order = self.request.query_params.get('order')

        if sort_field:
            if order == 'desc':
                sort_field = f'-{sort_field}'
            queryset = queryset.order_by(sort_field)

        return queryset



class IsAdminUserPermission(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff


class AdminTransactionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Transaction.objects.select_related("cashier").all()
    serializer_class = TransactionSerializer
    pagination_class = StandardResultsSetPagination
    permission_classes = [IsAdminUserPermission]

    filter_backends = [DjangoFilterBackend]

    def get_queryset(self):
        queryset = super().get_queryset()

        # Search
        search = self.request.query_params.get("search")
        if search:
            queryset = queryset.filter(
                Q(id__icontains=search) |
                Q(cashier__username__icontains=search)
            )

        # Sorting
        sort_field = self.request.query_params.get("sort")
        order = self.request.query_params.get("order")

        if sort_field:
            if order == "desc":
                sort_field = f"-{sort_field}"
            queryset = queryset.order_by(sort_field)
        else:
            queryset = queryset.order_by("-created_at")

        return queryset