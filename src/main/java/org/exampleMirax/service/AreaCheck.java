package org.exampleMirax.service;

import jakarta.enterprise.context.SessionScoped;
import jakarta.inject.Named;
import org.exampleMirax.model.AttemptBean;

import java.io.Serializable;
import java.time.LocalDateTime;

@Named("areaCheck")
@SessionScoped
public class AreaCheck implements Serializable {

    public void handleAttempt(AttemptBean attempt) {
        long startTime = System.nanoTime();

        boolean hit = checkHit(attempt);
        attempt.setResult(hit);
        attempt.setTime(LocalDateTime.now().withNano(0));
        attempt.setExecutionTime(System.nanoTime() - startTime);
    }

    private boolean checkHit(AttemptBean attempt) {
        var x = attempt.getX();
        var y = attempt.getY();
        var r = attempt.getR();
        // Первая четверть
        if (x>0 && y>0){
            return false;
        }
        // Вторая четверть
        else if (x<=0 && y>=0){
            return (-x<=r/2 && y<=r);
        }
        // Третья четверть
        else if (x<=0 && y<0){
            return (-(2*x + y) <= r);
        }
        // Четвертая четверть
        else {
            return ((x*x + y*y) <= r*r);
        }
    }
}
