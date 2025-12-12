from django.contrib import admin
from .models import Organization, Project, Task, TaskComment

@admin.register(Organization)
class OrganizationAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'created_at')
    prepopulated_fields = {'slug': ('name',)} # Auto fills the slug when we type the name

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'organization', 'status', 'due_date')
    list_filter = ('organization', 'status') # Adds a sidebar filter

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'project', 'status', 'assignee_email')
    list_filter = ('project', 'status')

@admin.register(TaskComment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ('task', 'author_email', 'created_at')