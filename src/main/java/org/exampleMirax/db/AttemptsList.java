package org.exampleMirax.db;

import jakarta.enterprise.context.SessionScoped;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import org.exampleMirax.model.AttemptBean;
import org.primefaces.model.FilterMeta;
import org.primefaces.model.LazyDataModel;
import org.primefaces.model.SortMeta;

import java.io.Serializable;
import java.util.List;
import java.util.Map;

@Named("attemptsList")
@SessionScoped
public class AttemptsList extends LazyDataModel<AttemptBean> {
    @Inject
    private AttemptsManager manager;

    @Override
    public int count(Map<String, FilterMeta> map) {
        return manager.getAttemptsCount();
    }

    @Override
    public List<AttemptBean> load(int first, int pageSize, Map<String, SortMeta> map, Map<String, FilterMeta> map1) {
        return manager.getAttemptsList(first, pageSize);
    }
}