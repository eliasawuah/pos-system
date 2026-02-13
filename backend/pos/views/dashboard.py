from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .services import (
    get_dashboard_stats,
    get_sales_chart,
    get_transactions_chart
)


class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(get_dashboard_stats())


class SalesChartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(get_sales_chart())


class TransactionsChartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(get_transactions_chart())
