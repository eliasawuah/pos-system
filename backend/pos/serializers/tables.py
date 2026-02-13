from rest_framework import serializers
from ..models import Product, Transaction

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


class TransactionSerializer(serializers.ModelSerializer):
    cashier = serializers.CharField(source="cashier.username", read_only=True)

    class Meta:
        model = Transaction
        fields = ["id", "cashier", "total_amount", "created_at"]