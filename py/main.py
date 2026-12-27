# Для событий, предупреждений, взаимодействия с браузером
from browser import bind, alert, window, console
# Используем компонент кнопка
from Controls.Button import Button
# Используем компонент ползунок
from Controls.Slider import Slider
# Используем компонент сцена и объект "частица"(для анимации молекул)
from Scene import Scene
from Scene.Objects import Particle

# Ползунок для температуры
slider_temp = Slider(label='Температура, ℃', min_value=-50, max_value=50, value=20)
# Кнопка запустить
button_run = Button(text="Запустить")
# Компонент сцена для молекул
scene = Scene()

#Добавляем молекулы
p = Particle(color = '#6384cb', radius = 15, x  = 50, y  = 40, vx = 200, vy = 200)
scene.addObject(p)


#Событие нажатие на кнопку "Запустить"
@bind(button_run.element, "click")
def do(e):
    if scene.isPlaying():
        scene.stop()
        button_run.text = 'Запустить'
    else:
        scene.play()
        button_run.text = 'Остановить'
    

