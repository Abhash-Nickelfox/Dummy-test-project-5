"""
Environment-specific settings loader
"""
import os

# Determine which settings to use based on DJANGO_ENV environment variable
env = os.getenv('DJANGO_ENV', 'dev')

if env == 'production':
    from .production import *
elif env == 'staging':
    from .staging import *
else:
    from .development import *
