package org.exampleMirax.model;

import jakarta.annotation.PostConstruct;
import jakarta.faces.view.ViewScoped;
import jakarta.inject.Named;

import java.io.Serializable;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

@Named
@ViewScoped
public class ClockView implements Serializable {
    private ZonedDateTime dateTime;

    @PostConstruct
    public void init() {
        dateTime = ZonedDateTime.now(ZoneId.of("UTC"));
    }

    public ZonedDateTime getDateTime() {
        return dateTime;
    }
    public void setDateTime(ZonedDateTime dateTime) {
        this.dateTime = dateTime;
    }

    public void updateTime() {
        dateTime = ZonedDateTime.now(ZoneId.of("UTC"));
    }

    public void setFormattedTime(String formattedTime) {
        // no-op
    }

    public String getFormattedTime() {
        return dateTime.format(DateTimeFormatter.ISO_INSTANT);
    }

}

