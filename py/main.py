# Для событий, предупреждений, взаимодействия с браузером
from browser import bind, alert, window, console
# Используем компонент кнопка
from Controls.Button import Button
# Используем компонент ползунок
from Controls.Slider import Slider

# Ползунок для температуры
slider_temp = Slider(label='Температура, ℃', min_value=-50, max_value=50, value=20)
# Кнопка запустить
button_run = Button(text="Запустить")

#Событие нажатие на кнопку "Запустить"
@bind(button_run.element, "click")
def do(e):
    console.log(slider_temp.value)
