# Для событий, предупреждений, взаимодействия с браузером
from browser import bind, alert, window, console
# Используем компонент кнопка
from Controls.Button import Button
# Используем компонент ползунок
from Controls.Slider import Slider
# Используем компонент сцена и объект "частица"(для анимации молекул)
from Scene import Scene
from Scene.Objects import Particle
# Используем библиотеку случайных чисел
import random
# Используем наши функции
from functions import *


# Ползунок для температуры
slider_temp = Slider(label='Температура, ℃', min_value=-50, max_value=50, value=20)
# Кнопка запустить
button_run = Button(text="Запустить")
# Компонент сцена для молекул
scene = Scene()

# Зададим константы для молекул
AIR_RADIUS = 10
AROMA_RADIUS = 13

# Добавляем молекулы воздуха
addParticles(50, '#4c74cb', AIR_RADIUS, scene, 250, AIR_RADIUS*2)

# Добавляем молекулы аромата
addParticles(12, '#cb4c4c', AROMA_RADIUS, scene, AROMA_RADIUS*2, scene.height - 200)


# Событие нажатие на кнопку "Запустить"
@bind(button_run.element, "click")
def do(e):
    if scene.isPlaying():
        scene.stop()
        button_run.text = 'Запустить'
    else:
        scene.play()
        button_run.text = 'Остановить'
        
# Событие следующего кадра на сцене
@bind(scene.element, "next")
def scene_next(e):
    for p in scene.objects:
        r = p.radius
        #console.log(p.x, scene.width)
        # Отталкивание частиц от бортика сцены
        if (p.vx > 0 and p.x + r >= scene.width) or (p.vx < 0 and p.x - r <= 0):
            p.vx = -p.vx
        if (p.vy > 0 and p.y + r >= scene.height) or (p.vy < 0 and p.y - r <= 0):
            p.vy = -p.vy
            
        # Отталкивание частиц друг от друга
        for p2 in scene.objects:
            pass
            
        
   
    

