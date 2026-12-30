function sceneNext(scene) {
	
    for (p of scene.objects) {
        const r = p.radius;

        // Отталкивание частиц от бортика сцены
        if (p.x + r >= scene.width) {
            p.x = scene.width - r;
            p.vx *= -1;
		} else if (p.x - r <= 0) {
            p.x = r;
            p.vx *= -1;
		}
        if (p.y + r >= scene.height) {
            p.y = scene.height - r;
            p.vy *= -1;
        } else if (p.y - r <= 0) {
            p.y = r;
            p.vy *= -1;
		}
	}		
}
