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


# Ползунок для температуры
slider_temp = Slider(label='Температура, ℃', min_value=-50, max_value=50, value=20)
# Кнопка запустить
button_run = Button(text="Запустить")
# Компонент сцена для молекул
scene = Scene()

# Зададим константы для молекул
AIR_RADIUS = 10
AROMA_RADIUS = 15
R4 = 4 * AIR_RADIUS

# Добавляем молекулы воздуха
for i in range(50):
    # Ищем подходящие координаты для молекулы
    bad = True
    while bad:
        x = random.randint(AIR_RADIUS*2, scene.width - AIR_RADIUS*2) 
        y = random.randint(200, scene.height - AIR_RADIUS - 5)        
        bad = False
        console.log(x)
        for p in scene.objects:
            if p.x - R4 < x and p.x + R4 > x and p.y - R4 < y and p.y + R4 > y:
                bad = True
                break        
        console.log(bad)
                
    scene.addObject(Particle(
        color = '#6384cb', 
        radius = AIR_RADIUS, 
        x = x, 
        y = y, 
        vx = random.randint(100, 150) * random.choice([-1, 1]), 
        vy = random.randint(100, 150) * random.choice([-1, 1])
    ))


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
        if p.x + r >= scene.width or p.x - r <= 0:
            p.vx = -p.vx
        if p.y + r >= scene.height or p.y - r <= 0:
            p.vy = -p.vy
        
   
    

