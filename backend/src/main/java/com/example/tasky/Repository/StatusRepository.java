package com.example.tasky.Repository;

import com.example.tasky.Model.Status;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StatusRepository extends JpaRepository<Status,Long> {
}
