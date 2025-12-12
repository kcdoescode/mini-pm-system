import graphene
from graphene_django import DjangoObjectType
from .models import Organization, Project, Task, TaskComment

class OrganizationType(DjangoObjectType):
    class Meta:
        model = Organization
        fields = "__all__"

class ProjectType(DjangoObjectType):
    class Meta:
        model = Project
        fields = "__all__"

class TaskCommentType(DjangoObjectType):
    class Meta:
        model = TaskComment
        fields = "__all__"

class TaskType(DjangoObjectType):
    class Meta:
        model = Task
        fields = "__all__"

class Query(graphene.ObjectType):
    all_projects = graphene.List(ProjectType)
    all_tasks = graphene.List(TaskType, project_id=graphene.ID())

    def resolve_all_projects(self, info):
        org_slug = info.context.headers.get('X-Org-Slug')
        if not org_slug:
            return Project.objects.none()
        return Project.objects.filter(organization__slug=org_slug)

    def resolve_all_tasks(self, info, project_id=None):
        org_slug = info.context.headers.get('X-Org-Slug')
        tasks = Task.objects.filter(project__organization__slug=org_slug)
        if project_id:
            return tasks.filter(project_id=project_id)
        return tasks

class CreateProject(graphene.Mutation):
    class Arguments:
        name = graphene.String(required=True)
        description = graphene.String()

    project = graphene.Field(ProjectType)

    def mutate(self, info, name, description=""):
        org_slug = info.context.headers.get('X-Org-Slug')
        organization = Organization.objects.get(slug=org_slug)
        project = Project(name=name, description=description, organization=organization, status='ACTIVE')
        project.save()
        return CreateProject(project=project)

class CreateTask(graphene.Mutation):
    class Arguments:
        project_id = graphene.ID(required=True)
        title = graphene.String(required=True)

    task = graphene.Field(TaskType)

    def mutate(self, info, project_id, title):
        project = Project.objects.get(pk=project_id)
        task = Task(title=title, project=project, status='TODO')
        task.save()
        return CreateTask(task=task)

class UpdateTask(graphene.Mutation):
    class Arguments:
        task_id = graphene.ID(required=True)
        status = graphene.String(required=True)

    task = graphene.Field(TaskType)

    def mutate(self, info, task_id, status):
        task = Task.objects.get(pk=task_id)
        task.status = status
        task.save()
        return UpdateTask(task=task)

# NEW: Create Comment
class CreateComment(graphene.Mutation):
    class Arguments:
        task_id = graphene.ID(required=True)
        content = graphene.String(required=True)

    comment = graphene.Field(TaskCommentType)

    def mutate(self, info, task_id, content):
        task = Task.objects.get(pk=task_id)
        comment = TaskComment(task=task, content=content, author_email="me@acme.com")
        comment.save()
        return CreateComment(comment=comment)

class Mutation(graphene.ObjectType):
    create_project = CreateProject.Field()
    create_task = CreateTask.Field()
    update_task = UpdateTask.Field()
    create_comment = CreateComment.Field() 

schema = graphene.Schema(query=Query, mutation=Mutation)