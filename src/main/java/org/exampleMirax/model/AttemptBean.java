package org.exampleMirax.model;

import jakarta.enterprise.context.SessionScoped;
import jakarta.inject.Named;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@ToString
@Named("attemptBean")
@SessionScoped
@Table(name = "attempts", schema = "s466823")
public class AttemptBean implements Serializable {

    public AttemptBean(double x, double y, double r) {
        this.x = x;
        this.y = y;
        this.r = r;
    }

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name="id", nullable=false, unique=true)
    private int id;

    @NotNull
    @Column(name="x", nullable = false)
    private double x;

    @NotNull
    @Column(name = "y", nullable = false)
    private double y;

    @NotNull
    @Column(name = "r", nullable = false)
    private double r;

    @NotNull
    @Column(name = "result", nullable = false)
    private boolean result;

    @NotNull
    @Column(name="time", nullable = false)
    private LocalDateTime time;

    @NotNull
    @Column(name="execution_time", nullable = false)
    private double executionTime;

}
