package com.vidzai.procurement.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.Map;

public class GoodsReceiptCreateDto {
    @NotBlank
    private String deliveryNoteNumber;
    private String remarks;
    private Map<Long, Integer> receivedQuantities; // orderItemId -> qty received

    public GoodsReceiptCreateDto() {}

    public String getDeliveryNoteNumber() { return deliveryNoteNumber; }
    public void setDeliveryNoteNumber(String deliveryNoteNumber) { this.deliveryNoteNumber = deliveryNoteNumber; }
    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
    public Map<Long, Integer> getReceivedQuantities() { return receivedQuantities; }
    public void setReceivedQuantities(Map<Long, Integer> receivedQuantities) { this.receivedQuantities = receivedQuantities; }
}
