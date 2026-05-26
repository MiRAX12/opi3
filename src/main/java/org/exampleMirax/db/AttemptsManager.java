package org.exampleMirax.db;

import jakarta.enterprise.context.SessionScoped;
import jakarta.faces.context.FacesContext;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import lombok.Getter;
import lombok.Setter;
import org.exampleMirax.model.AttemptBean;
import org.exampleMirax.rest.DotResource;
import org.exampleMirax.service.AreaCheck;

import java.io.Serializable;
import java.util.List;
import java.util.Map;


@Named("attemptsManager")
@SessionScoped
public class AttemptsManager implements Serializable {
    private static final int LATEST_ATTEMPTS_COUNT = 4;

    private double x;
    private double y;
    private double r;

    @PersistenceContext
    private EntityManager entityManager;

    @Inject
    private AreaCheck areaCheck;

    @Transactional
    public AttemptBean addAttempt() {
        AttemptBean attempt = new AttemptBean();
        attempt.setX(x);
        attempt.setY(y);
        attempt.setR(r);
        areaCheck.handleAttempt(attempt);

        entityManager.persist(attempt);
        return attempt;
    }

    @Transactional
    public AttemptBean addAttempt(AttemptBean attempt){
        areaCheck.handleAttempt(attempt);
        entityManager.persist(attempt);
        return attempt;
    }

    @Transactional
    public void clearAttempts() {
        entityManager.createQuery("delete from AttemptBean attempt").executeUpdate();
    }

    public List<AttemptBean> getAttemptsList(int start, int count) {
        return entityManager.createQuery("select attempt from AttemptBean attempt", AttemptBean.class)
                .setFirstResult(start).setMaxResults(count).getResultList();
    }


    public int getLastId() {
        try {
            return entityManager.createQuery("select max(attempt.id) from AttemptBean attempt", Integer.class).getSingleResult();
        } catch (Exception ex) {
            return 0;
            }
        }

    public double getLastR() {
        try {
            return entityManager.createQuery("select attempt.r from AttemptBean attempt" +
                    " where attempt.id = (select max(a2.id) from AttemptBean a2)", Double.class).getSingleResult();
        } catch (Exception ex) {
            return 1;
        }
    }

    public List<AttemptBean> getLatestAttemptsList() {
        int attemptsCount = getAttemptsCount();
        int firstResultIndex = Math.max(attemptsCount - LATEST_ATTEMPTS_COUNT, 0);
        return  entityManager.createQuery("select attempt From AttemptBean attempt", AttemptBean.class)
                .setFirstResult(firstResultIndex).setMaxResults(LATEST_ATTEMPTS_COUNT).getResultList();
    }

    public int getAttemptsCount() {
        return entityManager.createQuery("select count(attempt) from AttemptBean attempt", Number.class).getSingleResult().intValue();
    }

    @Transactional
    public void addAttemptFromJsParams(int currentR) {
        final Map<String, String> params = FacesContext.getCurrentInstance().getExternalContext().getRequestParameterMap();

        try {
            var x = Double.parseDouble(params.get("x"));
            var y = Double.parseDouble(params.get("y"));
            var graphR = Double.parseDouble(params.get("r"));

            final AttemptBean attemptBean = new AttemptBean(
                    x / graphR * currentR,
                    y / graphR * currentR,
                    currentR
            );
            addAttempt(attemptBean);
        } catch (IllegalArgumentException e) {
            e.printStackTrace();
        }
    }

    public double getX() {
        return x;
    }

    public double getY() {
        return y;
    }

    public double getR() {
        return r;
    }

    public EntityManager getEntityManager() {
        return entityManager;
    }

    public AreaCheck getAreaCheck() {
        return areaCheck;
    }

    public void setX(double x) {
        this.x = x;
    }

    public void setY(double y) {
        this.y = y;
    }

    public void setR(double r) {
        this.r = r;
    }

    public void setEntityManager(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    public void setAreaCheck(AreaCheck areaCheck) {
        this.areaCheck = areaCheck;
    }
}
