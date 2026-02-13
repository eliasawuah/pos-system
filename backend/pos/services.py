from django.db.models import Sum, Count
from django.utils.timezone import now
from datetime import timedelta
from pos.models import Transaction, User
from django.db.models.functions import TruncDay


def get_dashboard_stats():
    total_sales = Transaction.objects.aggregate(
        total=Sum('total_amount')
    )['total'] or 0

    total_transactions = Transaction.objects.count()

    active_cashiers = User.objects.filter(
        role='cashier',
        transaction__created_at__gte=now() - timedelta(days=1)
    ).distinct().count()

    return {
        "total_sales": total_sales,
        "total_transactions": total_transactions,
        "active_cashiers": active_cashiers
    }


def get_sales_chart():
    last_7_days = now() - timedelta(days=7)

    sales = (
        Transaction.objects
        .filter(created_at__gte=last_7_days)
        .annotate(day=TruncDay('created_at'))
        .values('day')
        .annotate(total=Sum('total_amount'))
        .order_by('day')
    )

    return {
        "labels": [entry['day'].strftime('%a') for entry in sales],
        "data": [float(entry['total']) for entry in sales]
    }


def get_transactions_chart():
    last_7_days = now() - timedelta(days=7)

    transactions = (
        Transaction.objects
        .filter(created_at__gte=last_7_days)
        .annotate(day=TruncDay('created_at'))
        .values('day')
        .annotate(count=Count('id'))
        .order_by('day')
    )

    return {
        "labels": [entry['day'].strftime('%a') for entry in transactions],
        "data": [entry['count'] for entry in transactions]
    }
