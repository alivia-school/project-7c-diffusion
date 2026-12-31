# Для событий, предупреждений, взаимодействия с браузером
from browser import bind, alert, window, console, timer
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

# Полslider_tempзунок для температуры
slider_temp = Slider(label='Температура, ℃', min_value=-273, max_value=300, value=25)
# Кнопка заново
button_run = Button(text="Заново")
# Компонент сцена для молекул
scene = Scene()

# Переменная для таймера
seconds = 0
# Зададим константы для молекул
INITIAL_VELOCITY = 150
AIR_RADIUS = 5
AIR_MASS = 1.0
AROMA_RADIUS = 7
AROMA_MASS = 4.0

# Функция заполнения сцены
def sceneFill():     
    # Добавляем молекулы воздуха
    addParticles(400, '#4c74cb', AIR_RADIUS, AIR_MASS, INITIAL_VELOCITY, 
        scene, AIR_RADIUS*2, AIR_RADIUS*2, AIR_RADIUS*2, AIR_RADIUS*2)
    # Добавляем молекулы аромата
    addParticles(50, '#cb4c4c', AROMA_RADIUS, AROMA_MASS, INITIAL_VELOCITY, 
        scene, AROMA_RADIUS*2, scene.height - 100, scene.width - 100, AIR_RADIUS*2)

# Заполняем сцену
sceneFill()
scene.play()

# Событие нажатие на кнопку "Заново"
@bind(button_run.element, "click")
def do(e):
    global seconds
    seconds = 0
    timer_interval()
    scene.clear()
    sceneFill()


# Событие следующего кадра на сцене
@bind(scene.element, "next")
def scene_next(e):
    window.sceneNext(scene.object, slider_temp.value, e.detail.timeDelta)
    
# Подключаем таймер
def timer_interval():
  global seconds
  mins = seconds // 60
  secs = seconds % 60
  button_run.text = f"({mins:02d}:{secs:02d}) Заново"
  seconds += 1

timer_interval()  
timer.set_interval(timer_interval, 1000)
  