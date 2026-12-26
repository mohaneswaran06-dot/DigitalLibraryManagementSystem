
package com.oasis.digitallibrary.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.oasis.digitallibrary.entity.Member;
import com.oasis.digitallibrary.repository.MemberRepository;

@Service
public class MemberService {

    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    // Register a new member
    public Member addMember(Member member) {

        if (memberRepository.existsByEmail(member.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        return memberRepository.save(member);
    }

    // Get all members
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }

    // Get member by ID
    public Member getMemberById(Long id) {

        return memberRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Member not found"));
    }

    // Update member
    public Member updateMember(Long id, Member updatedMember) {

        Member existingMember = getMemberById(id);

        if (!existingMember.getEmail().equals(updatedMember.getEmail())
                && memberRepository.existsByEmail(updatedMember.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        existingMember.setFullName(updatedMember.getFullName());
        existingMember.setEmail(updatedMember.getEmail());
        existingMember.setPhone(updatedMember.getPhone());
        existingMember.setMembershipType(
                updatedMember.getMembershipType()
        );

        return memberRepository.save(existingMember);
    }

    // Delete member
    public void deleteMember(Long id) {
        Member member = getMemberById(id);
        memberRepository.delete(member);
    }

    // Search member by name
    public List<Member> searchByName(String name) {
        return memberRepository
                .findByFullNameContainingIgnoreCase(name);
    }

    // Search members by membership type
    public List<Member> searchByMembershipType(String type) {
        return memberRepository
                .findByMembershipTypeIgnoreCase(type);
    }
}
