/**
 * Функция расчета масштаба скорости
 * 1. СВЯЗЬ ТЕМПЕРАТУРЫ И СКОРОСТИ (Молекулярно-кинетическая теория)
 * Средняя кинетическая энергия поступательного движения молекулы:
 * E_k = (3/2) * k_B * T = (m * v^2) / 2
 * Отсюда средняя квадратичная скорость: v = sqrt(3 * k_B * T / m)
 *
 * При изменении температуры от T_0 до T скорость масштабируется как:
 * v / v_0 = sqrt(T / T_0), где T — абсолютная температура в Кельвинах (T = t°C + 273.15).
 */
function velocityScale(tempC) {
  const T = tempC + 273.15; // Перевод в кельвины
  const T0 = 298.15; // Базовая комнатная температура в кельвинах(25°C + 273.15)
  return Math.sqrt(T / T0);
}


/**
 * Функция расчета частиц
 */
function sceneNext(scene, temp, dt) {
    const particles = scene.objects;
    
    // Маштаб скорости для всех частиц в завизимости от температуры окружающей среды
    const vscale = velocityScale(temp);
    
    // Перебор частиц 
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const r = p.radius;
        
        p.vscale = velocityScale(temp);
        
        // Отталкивание от граней
        if (p.x - r < 0) {
          p.x = r;
          p.vx *= -1;
        } else if (p.x + r > scene.width) {
          p.x = scene.width - r;
          p.vx *= -1;
        }
        if (p.y - r < 0) {
          p.y = r;
          p.vy *= -1;
        } else if (p.y + r > scene.height) {
          p.y = scene.height - r;
          p.vy *= -1;
        }  

    } 
    
    // Перебор всех уникальных пар частиц  для расчета сил и столкновений
       /**
     * 3. МЕЖМОЛЕКУЛЯРНОЕ ВЗАИМОДЕЙСТВИЕ И УПРУГИЕ СТОЛКНОВЕНИЯ
     * В реальных газах на средних дистанциях действуют слабые силы притяжения Ван-дер-Ваальса
     * (упрощенный аналог потенциала Леннарда-Джонса: F ~ (sigma/r)^13 - (sigma/r)^7),
     * а при непосредственном контакте — жесткое отталкивание (упругий удар).
     */
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];

            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const dist = Math.hypot(dx, dy);
            if (dist === 0) return;

            const minDist = p1.radius + p2.radius + 1; // Сумма радиусов (диаметр столкновения sigma)
            const nx = dx / dist; // Единичный вектор нормали по X
            const ny = dy / dist; // Единичный вектор нормали по Y

            // А. ДАЛЬНОДЕЙСТВУЮЩЕЕ ПРИТЯЖЕНИЕ ВАН-ДЕР-ВААЛЬСА
            // Действует в зоне от 1.0 * minDist до 3.5 * minDist.
            // При низких температурах это заставляет молекулы слегка группироваться (конденсация).
            const interactionRadius = minDist * 3.5;
            if (dist >= minDist && dist < interactionRadius) {
                // Сила убывает обратно пропорционально квадрату/кубу расстояния
                const attractionStrength = 0.015;
                const force = attractionStrength * (1 - dist / interactionRadius);

                // Второй закон Ньютона: a = F / m (и третий закон: F_12 = -F_21)
                // Применяем ускорения к частицам               
                p1.vx += ((force * nx) / p1.mass)*dt;
                p1.vy += ((force * ny) / p1.mass)*dt;
                p2.vx -= ((force * nx) / p2.mass)*dt;
                p2.vy -= ((force * ny) / p2.mass)*dt;
            }

            // Б. АБСОЛЮТНО УПРУГОЕ СТОЛКНОВЕНИЕ (r < R_1 + R_2)
            if (dist < minDist) {
                // Шаг 1: Коррекция позиций (предотвращение взаимного проникновения твердых сфер)
                const overlap = (minDist - dist) / 2;
                p1.x -= nx * overlap;
                p1.y -= ny * overlap;
                p2.x += nx * overlap;
                p2.y += ny * overlap;

                // Шаг 2: Расчет проекции относительной скорости на нормаль удара
                // v_rel = (v_2 - v_1) · n
                const dvx = p2.vx - p1.vx;
                const dvy = p2.vy - p1.vy;
                const velAlongNormal = dvx * nx + dvy * ny;

                // Если частицы уже движутся в разные стороны, столкновение обработано
                //if (velAlongNormal > 0) return;

                /**
                 * Шаг 3: Закон сохранения импульса и кинетической энергии для упругого удара (e = 1):
                 * m_1 * v_1 + m_2 * v_2 = m_1 * v'_1 + m_2 * v'_2
                 * Величина импульса силы J вдоль нормали:
                 * J = -(1 + e) * v_rel / (1/m_1 + 1/m_2) = -2 * v_rel * m_1 * m_2 / (m_1 + m_2)
                 */
                const restitution = 1.0; // Коэффициент восстановления (1 = идеальная упругость)
                const impulse = -(1 + restitution) * velAlongNormal / (1 / p1.mass + 1 / p2.mass);

                // Изменение скоростей частиц: v' = v ± (J / m) * n
                p1.vx -= (impulse / p1.mass) * nx;
                p1.vy -= (impulse / p1.mass) * ny;
                p2.vx += (impulse / p2.mass) * nx;
                p2.vy += (impulse / p2.mass) * ny;
            }
        }
    } 
}