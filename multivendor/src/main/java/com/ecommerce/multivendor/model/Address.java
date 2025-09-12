package com.ecommerce.multivendor.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.Objects;

@Entity
@Table(name = "Address")
@FieldDefaults(level = AccessLevel.PRIVATE)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
//@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Address {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)

    Long id;
    String name;
    String locality;
    String address;
    String city;
    String state;
    String zip;
    String pinCode;
    String mobile;

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Address address1 = (Address) o;
        return
                Objects.equals(name, address1.name)
                && Objects.equals(locality, address1.locality)
                && Objects.equals(address, address1.address)
                && Objects.equals(city, address1.city)
                && Objects.equals(state, address1.state)
                && Objects.equals(zip, address1.zip)
                && Objects.equals(pinCode, address1.pinCode)
                && Objects.equals(mobile, address1.mobile);
    }

    @Override
    public int hashCode() {
        return Objects.hash( name, locality, address, city, state, zip, pinCode, mobile);
    }
}
