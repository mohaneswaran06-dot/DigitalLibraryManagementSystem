
package com.oasis.digitallibrary.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.oasis.digitallibrary.entity.Member;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {

    List<Member> findByFullNameContainingIgnoreCase(String fullName);

    boolean existsByEmail(String email);

    List<Member> findByMembershipTypeIgnoreCase(String membershipType);
}
