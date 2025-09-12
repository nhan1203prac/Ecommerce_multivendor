package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.config.JwtProvider;
import com.ecommerce.multivendor.domain.AccountStatus;
import com.ecommerce.multivendor.domain.USER_ROLE;
import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Address;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.repository.AddressRepository;
import com.ecommerce.multivendor.repository.SellerRepository;
import com.ecommerce.multivendor.service.SellerService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class SellerServiceIml implements SellerService {
    SellerRepository sellerRepository;
    PasswordEncoder passwordEncoder;
    AddressRepository addressRepository;
    @Override
    public Seller getSellerProfile(String jwt) throws SellerException {
        String email = JwtProvider.getEmailFromJwt(jwt);

        return this.getSellerByEmail(email);
    }

    @Override
    public Seller createSeller(Seller req) throws Exception {
        Seller seller = sellerRepository.findByEmail(req.getEmail());
        if(seller != null){
            throw new Exception("Seller aready exist, use anothor email");

        }
        Address address = addressRepository.save(req.getPickupAddress());
        Seller newSeller = new Seller();
        newSeller.setRole(USER_ROLE.ROLE_SELLER);
        newSeller.setEmail(req.getEmail());
        newSeller.setPassword(passwordEncoder.encode(req.getPassword()));
        newSeller.setSellerName(req.getSellerName());
        newSeller.setPickupAddress(address);
        newSeller.setGSTIN(req.getGSTIN());
        newSeller.setRole(req.getRole());
        newSeller.setMobile(req.getMobile());
        newSeller.setBankDetails(req.getBankDetails());
        newSeller.setBusinessDetails(req.getBusinessDetails());
        newSeller = sellerRepository.save(newSeller);
        return sellerRepository.save(newSeller);
    }

    @Override
    public Seller getSellerById(Long id) throws SellerException {
        return sellerRepository.findById(id).orElseThrow(()->new SellerException("Seller not found with id: "+id));
    }

    @Override
    public Seller getSellerByEmail(String email) throws SellerException {
        Seller seller = sellerRepository.findByEmail(email);
        if(seller == null){
            throw new SellerException("Seller not found with email "+email);
        }
        return seller;
    }

    @Override
    public List<Seller> getAllSellers(AccountStatus status) {
        return sellerRepository.findByAccountStatus(status);
    }

    @Override
    public Seller updateSeller(Long id, Seller seller) throws Exception {
        Seller existingSeller = this.getSellerById(id);
        if(seller.getSellerName()!=null){
            existingSeller.setSellerName(seller.getSellerName());
        }
        if(seller.getMobile()!=null){
            existingSeller.setMobile(seller.getMobile());
        }
        if(seller.getEmail()!=null){
            existingSeller.setEmail(seller.getEmail());
        }
        if(seller.getBusinessDetails()!=null &&seller.getBusinessDetails().getBusinessName()!=null){
            existingSeller.getBusinessDetails().setBusinessName(
                    seller.getBusinessDetails().getBusinessName());

        }
        if(seller.getGSTIN()!=null){
            existingSeller.setGSTIN(seller.getGSTIN());
        }
        if(seller.getBankDetails()!=null
                && seller.getBankDetails().getAccountHolderName()!=null
                && seller.getBankDetails().getAccountNumber()!=null
                && seller.getBankDetails().getIfscCode()!=null){

            existingSeller.getBankDetails().setIfscCode(seller.getBankDetails().getIfscCode());
            existingSeller.getBankDetails().setAccountNumber(seller.getBankDetails().getAccountNumber());
            existingSeller.getBankDetails().setAccountHolderName(seller.getBankDetails().getAccountHolderName());
        }
        if(seller.getPickupAddress()!=null
                && seller.getPickupAddress().getState()!=null
                && seller.getPickupAddress().getAddress()!=null
                && seller.getPickupAddress().getMobile()!=null
                && seller.getPickupAddress().getCity()!=null){
            existingSeller.getPickupAddress().setCity(seller.getPickupAddress().getCity());
            existingSeller.getPickupAddress().setAddress(seller.getPickupAddress().getAddress());
            existingSeller.getPickupAddress().setMobile(seller.getPickupAddress().getMobile());
            existingSeller.getPickupAddress().setState(seller.getPickupAddress().getState());
            existingSeller.getPickupAddress().setPinCode(seller.getPickupAddress().getPinCode());
        }

        return sellerRepository.save(existingSeller);
    }

    @Override
    public void deleteSeller(Long id) {
        sellerRepository.deleteById(id);
    }

    @Override
    public Seller verifyEmail(String email, String otp) throws Exception {
        Seller seller = getSellerByEmail(email);
        seller.setEmailVerified(true);
        return sellerRepository.save(seller);

    }

    @Override
    public Seller updateSellerAccountStatus(Long id, AccountStatus status) throws Exception {
        Seller seller = getSellerById(id);
        seller.setAccountStatus(status);
        return sellerRepository.save(seller);
    }
}
