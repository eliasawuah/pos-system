# pos/permissions.py

from rest_framework.permissions import BasePermission
from rest_framework import permissions

class IsAdminUserRole(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role == "admin"
        )


class IsAdminUserPermission(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff