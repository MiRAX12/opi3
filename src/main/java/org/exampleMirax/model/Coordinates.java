package org.exampleMirax.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.ToString;

@Getter
@ToString
@AllArgsConstructor
public class Coordinates {
    private final double x;
    private final int y;
    private final double r;
    private final boolean result;

    public Coordinates getCoordinates() {
        return new Coordinates(x, y, r, result);
    }
}
