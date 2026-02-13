from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from ..models import Product
from ..serializers.barcode import ProductSerializer

@api_view(['GET'])
def get_product_by_barcode(request, barcode):
    try:
        product = Product.objects.get(barcode=barcode)
        serializer = ProductSerializer(product)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response(
            {"error": "Product not found"},
            status=status.HTTP_404_NOT_FOUND
        )
