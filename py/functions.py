# Используем объект "частица"(для анимации молекул)
from Scene.Objects import Particle
# Используем библиотеку случайных чисел
import random



def addParticles(count, color, radius, scene, limit_top, limit_bottom):
    # Добавляем молекулы
    R2 = 2 * radius
    R4 = 4 * radius
    for i in range(count):
        # Ищем подходящие координаты для молекулы
        bad = True
        while bad:
            x = random.randint(R2, scene.width - R2) 
            y = random.randint(limit_top, scene.height - limit_bottom)        
            bad = False
            for p in scene.objects:
                if p.x - R4 < x and p.x + R4 > x and p.y - R4 < y and p.y + R4 > y:
                    bad = True
                    break
         # Добавляем молекулы на сцену          
        scene.addObject(Particle(
            color = color, 
            radius = radius, 
            x = x, 
            y = y, 
            vx = random.randint(100, 150) * random.choice([-1, 1]), 
            vy = random.randint(100, 150) * random.choice([-1, 1])
        ))

