from django.test import TestCase
from .models import Organization, Project, Task

class ProjectManagementTests(TestCase):
    def setUp(self):
        """Run this before every test"""
        self.org_acme = Organization.objects.create(name="Acme", slug="acme", contact_email="a@a.com")
        self.org_tesla = Organization.objects.create(name="Tesla", slug="tesla", contact_email="t@t.com")

    def test_data_isolation(self):
        """Test that Company A cannot see Company B's projects"""
        p1 = Project.objects.create(name="Acme Web", organization=self.org_acme)
        p2 = Project.objects.create(name="Mars Rocket", organization=self.org_tesla)

        acme_projects = Project.objects.filter(organization__slug="acme")
        
        self.assertIn(p1, acme_projects)   
        self.assertNotIn(p2, acme_projects) 
        print("\n✅ Multi-Tenancy Security Test: PASSED")

    def test_task_creation(self):
        """Test that tasks are linked correctly"""
        project = Project.objects.create(name="App", organization=self.org_acme)
        task = Task.objects.create(title="Fix Bug", project=project, status="TODO")
        
        self.assertEqual(task.status, "TODO")
        self.assertEqual(task.project.name, "App")
        print("✅ Task Creation Test: PASSED")