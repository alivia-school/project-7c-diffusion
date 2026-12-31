# Используем объект "частица"(для анимации молекул)
from Scene.Objects import Particle
# Используем библиотеку случайных чисел
import random
# Используем математическую библиотеку 
import math


def addParticles( count, color, radius, mass, initialVelocity, 
                  scene, limit_top, limit_bottom, limit_left, limit_right):
    R4 = radius*4                  
    # Добавляем молекулы
    for i in range(count):
        x = random.randint(limit_left, scene.width - limit_right) 
        y = random.randint(limit_top, scene.height - limit_bottom)        
 
        # Cлучайное по направлениям распределение начальных скоростей
        angle = random.random() * math.pi * 2;
        # Согласно формуле v ~ 1 / sqrt(m), тяжелые молекулы при той же температуре движутся медленнее
        massInitialVelocity = (initialVelocity / math.sqrt(mass))
        
        # Добавляем молекулы на сцену          
        scene.addObject(Particle(
            color = color, 
            radius = radius, 
            x = x, 
            y = y,
            mass = mass,
            vx = math.cos(angle) * massInitialVelocity, 
            vy = math.sin(angle) * massInitialVelocity
        ))

