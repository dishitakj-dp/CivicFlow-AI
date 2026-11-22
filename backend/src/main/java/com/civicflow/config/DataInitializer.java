package com.civicflow.config;

import com.civicflow.entity.AuditLog;
import com.civicflow.entity.Complaint;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.entity.enums.Sentiment;
import com.civicflow.repository.AuditLogRepository;
import com.civicflow.repository.ComplaintRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ComplaintRepository complaintRepository;
    private final AuditLogRepository auditLogRepository;

    public DataInitializer(ComplaintRepository complaintRepository, AuditLogRepository auditLogRepository) {
        this.complaintRepository = complaintRepository;
        this.auditLogRepository = auditLogRepository;
    }

    @Override
    public void run(String... args) {
        if (complaintRepository.count() > 0) {
            return; // Data already exists
        }

        LocalDateTime now = LocalDateTime.now();

        // 1. Water - Severe Contamination (High, In Progress)
        Complaint c1 = createComplaint(
                "CF-2026-10114",
                "Severe drinking water contamination in Indiranagar 4th Block",
                "Water coming out of taps is muddy, foul-smelling and contains dark particles. Several families have reported stomach infections. Urgent inspection and pipeline flush needed.",
                "Contaminated Water Quality",
                Department.WATER,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.IN_PROGRESS,
                "Ward 84, 12th Main, Indiranagar, Bengaluru",
                "Aarav Mehta",
                "aarav.mehta@example.com",
                "+91 98765 43210",
                "Eng. Rajesh Sharma (Water Supply Div)",
                "Water quality testing kit dispatched. Pipeline inspection team on site.",
                0.96,
                "contaminated water, drinking water, foul smelling",
                48,
                now.minusHours(30),
                now.minusHours(10),
                null
        );

        // 2. Water - Burst (High, Submitted)
        Complaint c2 = createComplaint(
                "CF-2026-10115",
                "Major water pipeline burst on Old Airport Road",
                "A high pressure underground pipe burst near the junction, flooding the entire street and cutting off water supply to 500+ households for the past 24 hours.",
                "Water Pipeline Leak / Burst",
                Department.WATER,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.SUBMITTED,
                "Opposite Command Hospital, Old Airport Rd, Bengaluru",
                "Priya Nambiar",
                "priya.n@example.com",
                "+91 98451 12345",
                "Eng. Rajesh Sharma (Water Supply Div)",
                null,
                0.95,
                "pipe burst, water supply, flooding, pipeline",
                48,
                now.minusHours(12),
                now.minusHours(12),
                null
        );

        // 3. Water - Sewage (High, Escalated / Overdue)
        Complaint c3 = createComplaint(
                "CF-2026-10116",
                "Overflowing sewage manhole near St. Joseph School",
                "Open manhole spewing raw sewage directly onto the pedestrian footpath right outside school entrance for three days. Severe health hazard for children.",
                "Drainage & Sewage Overflow",
                Department.WATER,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.ESCALATED,
                "Ward 112, Richmond Circle, Bengaluru",
                "Vikramaditya Roy",
                "v.roy@example.com",
                "+91 97312 98765",
                "Eng. Rajesh Sharma (Water Supply Div)",
                "SLA breached. Escalated to Chief Municipal Engineer for emergency suction tanker dispatch.",
                0.94,
                "sewage, manhole, three days, overflowing",
                48,
                now.minusHours(72),
                now.minusHours(2),
                null
        );

        // 4. Water - Low Pressure (Medium, Resolved)
        Complaint c4 = createComplaint(
                "CF-2026-10117",
                "Low water pressure in residential apartment complex",
                "Municipal water supply pressure is extremely low since last Thursday. Unable to fill overhead tanks on upper floors.",
                "Water Supply Disruption",
                Department.WATER,
                Priority.MEDIUM,
                Sentiment.NEUTRAL,
                ComplaintStatus.RESOLVED,
                "Sector 3, HSR Layout, Bengaluru",
                "Sunita Deshmukh",
                "sunita.d@example.com",
                "+91 99160 54321",
                "Eng. Rajesh Sharma (Water Supply Div)",
                "Booster pump valve cleared of sediment blockage. Normal pressure restored.",
                0.91,
                "low pressure, water supply",
                120,
                now.minusDays(5),
                now.minusDays(1),
                now.minusDays(1)
        );

        // 5. Electricity - Fallen Pole Live Wire (Critical, In Progress)
        Complaint c5 = createComplaint(
                "CF-2026-10221",
                "Fallen electricity pole with live wire sparking after storm",
                "Heavy thunderstorm caused concrete electric pole to snap. Live high tension wire is lying across the road and actively sparking. Immediate danger of electrocution to commuters!",
                "Hazardous Live Wire / Pole Risk",
                Department.ELECTRICITY,
                Priority.CRITICAL,
                Sentiment.NEGATIVE,
                ComplaintStatus.IN_PROGRESS,
                "Cross Road 5, Malleshwaram, Bengaluru",
                "Karthik Swaminathan",
                "karthik.s@example.com",
                "+91 98860 11223",
                "Er. Suresh Kumar (Power Grid Operations)",
                "Substation feeder de-energized remotely at 14:15. Emergency repair van arrived with crane.",
                0.99,
                "fallen electricity pole, live wire, sparking, electrocution",
                12,
                now.minusHours(5),
                now.minusHours(1),
                null
        );

        // 6. Electricity - Blackout (High, Submitted)
        Complaint c6 = createComplaint(
                "CF-2026-10222",
                "Frequent blackout and voltage fluctuations burning appliances",
                "Continuous power cuts every 20 minutes for the past 3 days. High voltage surge has already damaged refrigerators in multiple homes across the colony.",
                "Grid Power Outage",
                Department.ELECTRICITY,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.SUBMITTED,
                "Ward 65, Rajajinagar 3rd Stage, Bengaluru",
                "Deepak Varma",
                "deepak.varma@example.com",
                "+91 98450 99887",
                "Er. Suresh Kumar (Power Grid Operations)",
                null,
                0.93,
                "blackout, power cut, voltage fluctuation, 3 days",
                48,
                now.minusHours(18),
                now.minusHours(18),
                null
        );

        // 7. Electricity - Streetlight (Medium, In Progress)
        Complaint c7 = createComplaint(
                "CF-2026-10223",
                "Streetlights not working on dark junction",
                "Six consecutive street lights have been dark for 2 weeks, leading to safety concerns for evening pedestrians and women commuters.",
                "Street Lighting Malfunction",
                Department.ELECTRICITY,
                Priority.MEDIUM,
                Sentiment.NEUTRAL,
                ComplaintStatus.IN_PROGRESS,
                "Outer Ring Road junction, Marathahalli, Bengaluru",
                "Neha Agarwal",
                "neha.a@example.com",
                "+91 97422 33445",
                "Er. Suresh Kumar (Power Grid Operations)",
                "Cable fault localized. Lineman replacing driver units.",
                0.88,
                "streetlight, street light, dark street",
                120,
                now.minusDays(3),
                now.minusHours(15),
                null
        );

        // 8. Electricity - Transformer (High, Resolved)
        Complaint c8 = createComplaint(
                "CF-2026-10224",
                "Transformer oil leakage and buzzing sound",
                "Distribution transformer producing loud buzzing noise and dripping oil onto sidewalk.",
                "Transformer Breakdown",
                Department.ELECTRICITY,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.RESOLVED,
                "BTM 2nd Stage, 7th Cross, Bengaluru",
                "Manoj Joshi",
                "manoj.j@example.com",
                "+91 98801 44556",
                "Er. Suresh Kumar (Power Grid Operations)",
                "Cooling radiator gasket replaced and oil refilled. Transformer load balanced.",
                0.92,
                "transformer, power",
                48,
                now.minusDays(4),
                now.minusDays(2),
                now.minusDays(2)
        );

        // 9. Roads - Potholes (High, In Progress)
        Complaint c9 = createComplaint(
                "CF-2026-10331",
                "Massive crater-like potholes causing two-wheeler accidents",
                "Multiple deep potholes spanning the entire width of 80 Feet Road. Yesterday an auto-rickshaw overturned. Urgent asphalt patching required before another collision.",
                "Pothole & Surface Damage",
                Department.ROADS,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.IN_PROGRESS,
                "80 Feet Road, Koramangala 4th Block, Bengaluru",
                "Siddharth Rao",
                "siddharth.r@example.com",
                "+91 99001 22334",
                "Er. Ananya Sen (Civic Infrastructure)",
                "Cold mix asphalt patch team scheduled for night shift.",
                0.95,
                "potholes, road damage, asphalt",
                48,
                now.minusHours(22),
                now.minusHours(6),
                null
        );

        // 10. Roads - Traffic Signal (High, Submitted)
        Complaint c10 = createComplaint(
                "CF-2026-10332",
                "Traffic signal lights completely dead at busy 4-way intersection",
                "Traffic signal lights stopped functioning 2 days ago. Complete gridlock during peak hours with high collision risk.",
                "Traffic Signal Failure",
                Department.ROADS,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.SUBMITTED,
                "Sony World Signal Junction, Koramangala, Bengaluru",
                "Ananya Chatterjee",
                "ananya.c@example.com",
                "+91 97399 88776",
                "Er. Ananya Sen (Civic Infrastructure)",
                null,
                0.96,
                "traffic signal, signal broken, junction",
                48,
                now.minusHours(14),
                now.minusHours(14),
                null
        );

        // 11. Roads - Missing Manhole Cover (Critical, Escalated / Overdue)
        Complaint c11 = createComplaint(
                "CF-2026-10334",
                "Missing manhole cover on high-speed carriageway",
                "Open manhole cavity in middle of road without warning barricades or reflector cones. Extreme fatal danger for cars and bikers at night.",
                "Major Road Subsidence",
                Department.ROADS,
                Priority.CRITICAL,
                Sentiment.NEGATIVE,
                ComplaintStatus.ESCALATED,
                "Kanakapura Main Road, JP Nagar 6th Phase, Bengaluru",
                "Gautam Iyer",
                "gautam.i@example.com",
                "+91 98455 66778",
                "Er. Ananya Sen (Civic Infrastructure)",
                "Emergency barricading erected. Heavy-duty cast iron cover replacement in transit.",
                0.97,
                "manhole cover missing, hazard, fatal, road",
                12,
                now.minusHours(26),
                now.minusHours(3),
                null
        );

        // 12. Roads - Pavement Repair (Medium, Resolved)
        Complaint c12 = createComplaint(
                "CF-2026-10333",
                "Broken pavement tiles and uncovered stormwater drain",
                "Pedestrian sidewalk collapsed into drain cavity, elderly pedestrians at risk of falling.",
                "Pedestrian / Divider Damage",
                Department.ROADS,
                Priority.MEDIUM,
                Sentiment.NEUTRAL,
                ComplaintStatus.RESOLVED,
                "Commercial Street, Tasker Town, Bengaluru",
                "Farhan Qureshi",
                "farhan.q@example.com",
                "+91 98862 33441",
                "Er. Ananya Sen (Civic Infrastructure)",
                "Pre-cast concrete pavers laid and sealed. Kerb stone repainted.",
                0.89,
                "footpath, sidewalk, pavement",
                120,
                now.minusDays(6),
                now.minusDays(2),
                now.minusDays(2)
        );

        // 13. Sanitation - Garbage Week Not Collected (High, Submitted)
        Complaint c13 = createComplaint(
                "CF-2026-10441",
                "Garbage not collected for a week causing toxic stench",
                "Municipal garbage collection truck has not visited our street for 8 days. Giant pile of decomposing waste attracting stray dogs, rats and flies right in front of residential homes.",
                "Solid Waste Collection Delay",
                Department.SANITATION,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.SUBMITTED,
                "Ward 150, Bellandur Lake Road, Bengaluru",
                "Rohan Kulkarni",
                "rohan.k@example.com",
                "+91 99800 12349",
                "Insp. Ramesh Patil (Solid Waste Mgmt)",
                null,
                0.96,
                "garbage not collected, a week, waste, stench",
                48,
                now.minusHours(20),
                now.minusHours(20),
                null
        );

        // 14. Sanitation - Debris in Park (Medium, In Progress)
        Complaint c14 = createComplaint(
                "CF-2026-10442",
                "Illegal commercial construction debris dumped in public park",
                "Trucks dumping concrete blocks, broken tiles and plaster into the children's park area overnight. Needs immediate removal and penal action.",
                "Illegal Garbage Dumping",
                Department.SANITATION,
                Priority.MEDIUM,
                Sentiment.NEGATIVE,
                ComplaintStatus.IN_PROGRESS,
                "Kuvempu Park, Vijayanagar, Bengaluru",
                "Shalini Hegde",
                "shalini.h@example.com",
                "+91 98440 88990",
                "Insp. Ramesh Patil (Solid Waste Mgmt)",
                "JCB loader arranged for debris clearance. CCTV footage being retrieved to penalize violator.",
                0.91,
                "dumping, debris, waste",
                120,
                now.minusDays(2),
                now.minusHours(8),
                null
        );

        // 15. Sanitation - Dead Animal Carcass (High, Resolved)
        Complaint c15 = createComplaint(
                "CF-2026-10444",
                "Rotting animal carcass near primary school boundary",
                "Decomposing stray cattle carcass emitting unbearable stench, children unable to use playground.",
                "Carcass Removal Required",
                Department.SANITATION,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.RESOLVED,
                "Ward 42, Hebbal Kempapura, Bengaluru",
                "Vinay Prasad",
                "vinay.p@example.com",
                "+91 98805 77665",
                "Insp. Ramesh Patil (Solid Waste Mgmt)",
                "Sanitation quick-response vehicle cleared carcass. Area sanitized with bleaching powder and lime.",
                0.98,
                "dead animal, rotting garbage, stench",
                48,
                now.minusDays(3),
                now.minusDays(2),
                now.minusDays(2)
        );

        // 16. Public Transport - Bus Delay (Medium, In Progress)
        Complaint c16 = createComplaint(
                "CF-2026-10551",
                "Frequent 45-minute delay on Route 500D buses during morning peak",
                "Transit buses consistently missing scheduled trips, leaving hundreds of office commuters stranded on outer ring road.",
                "Bus Transit Delay & Frequency",
                Department.PUBLIC_TRANSPORT,
                Priority.MEDIUM,
                Sentiment.NEGATIVE,
                ComplaintStatus.IN_PROGRESS,
                "Silk Board Transit Hub, Bengaluru",
                "Kavya Nair",
                "kavya.nair@example.com",
                "+91 97411 22334",
                "Officer Vikram Rao (Transit Fleet)",
                "Depot manager notified. Two supplementary trips inducted during 8:30-10:00 AM window.",
                0.89,
                "delayed bus, bus route, frequent delay",
                120,
                now.minusDays(2),
                now.minusHours(12),
                null
        );

        // 17. Public Transport - Shelter Maintenance (Low, Resolved)
        Complaint c17 = createComplaint(
                "CF-2026-10552",
                "Vandalized bus stop shelter with broken glass and roof",
                "Bus shelter shed damaged during storm, commuters standing in rain.",
                "Bus Shelter Maintenance",
                Department.PUBLIC_TRANSPORT,
                Priority.LOW,
                Sentiment.NEUTRAL,
                ComplaintStatus.RESOLVED,
                "Hosur Road, Bommanahalli, Bengaluru",
                "Arjun Sen",
                "arjun.sen@example.com",
                "+91 98452 33440",
                "Officer Vikram Rao (Transit Fleet)",
                "Polycarbonate roofing panels replaced and bench painted.",
                0.90,
                "bus stop, bus shelter",
                240,
                now.minusDays(8),
                now.minusDays(3),
                now.minusDays(3)
        );

        // 18. Public Transport - Reckless Conduct (High, Submitted)
        Complaint c18 = createComplaint(
                "CF-2026-10553",
                "Metro feeder bus reckless driving and skipping designated stops",
                "Driver speeding on narrow residential cross road, blowing loud pressure horn and refusing to halt at marked passenger stops.",
                "Operator Rash Conduct",
                Department.PUBLIC_TRANSPORT,
                Priority.HIGH,
                Sentiment.NEGATIVE,
                ComplaintStatus.SUBMITTED,
                "Whitefield Main Road, Kadugodi, Bengaluru",
                "Meera Krishnan",
                "meera.k@example.com",
                "+91 98867 44332",
                "Officer Vikram Rao (Transit Fleet)",
                null,
                0.92,
                "reckless driver, bus, bus stop",
                48,
                now.minusHours(8),
                now.minusHours(8),
                null
        );

        List<Complaint> list = List.of(c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18);
        for (Complaint c : list) {
            Complaint saved = complaintRepository.save(c);

            // Seed audit trail
            AuditLog initial = new AuditLog(
                    saved.getId(),
                    null,
                    ComplaintStatus.SUBMITTED,
                    saved.getCitizenName() + " (Citizen)",
                    "Complaint submitted via Citizen Portal. AI Engine classified to " + saved.getDepartment().getDisplayName() +
                    " (" + saved.getPriority().name() + " Priority)."
            );
            initial.setTimestamp(saved.getCreatedAt());
            auditLogRepository.save(initial);

            if (saved.getStatus() == ComplaintStatus.IN_PROGRESS || saved.getStatus() == ComplaintStatus.RESOLVED || saved.getStatus() == ComplaintStatus.ESCALATED) {
                AuditLog progress = new AuditLog(
                        saved.getId(),
                        ComplaintStatus.SUBMITTED,
                        ComplaintStatus.IN_PROGRESS,
                        saved.getAssignedOfficer(),
                        "Field team dispatched for on-site assessment and rectification."
                );
                progress.setTimestamp(saved.getCreatedAt().plusHours(2));
                auditLogRepository.save(progress);
            }

            if (saved.getStatus() == ComplaintStatus.RESOLVED) {
                AuditLog resolved = new AuditLog(
                        saved.getId(),
                        ComplaintStatus.IN_PROGRESS,
                        ComplaintStatus.RESOLVED,
                        saved.getAssignedOfficer(),
                        saved.getResolutionNotes() != null ? saved.getResolutionNotes() : "Issue remediated successfully."
                );
                resolved.setTimestamp(saved.getResolvedAt());
                auditLogRepository.save(resolved);
            } else if (saved.getStatus() == ComplaintStatus.ESCALATED) {
                AuditLog escalated = new AuditLog(
                        saved.getId(),
                        ComplaintStatus.IN_PROGRESS,
                        ComplaintStatus.ESCALATED,
                        "CivicFlow SLA Daemon",
                        "SLA deadline breached. Automatically escalated to Municipal Commissioner Desk."
                );
                escalated.setTimestamp(saved.getSlaDeadline().plusHours(1));
                auditLogRepository.save(escalated);
            }
        }
    }

    private Complaint createComplaint(
            String trackingNumber,
            String title,
            String description,
            String category,
            Department department,
            Priority priority,
            Sentiment sentiment,
            ComplaintStatus status,
            String location,
            String citizenName,
            String citizenEmail,
            String citizenPhone,
            String assignedOfficer,
            String resolutionNotes,
            Double confidenceScore,
            String extractedKeywords,
            Integer slaHours,
            LocalDateTime createdAt,
            LocalDateTime updatedAt,
            LocalDateTime resolvedAt
    ) {
        Complaint c = new Complaint();
        c.setTrackingNumber(trackingNumber);
        c.setTitle(title);
        c.setDescription(description);
        c.setCategory(category);
        c.setDepartment(department);
        c.setPriority(priority);
        c.setSentiment(sentiment);
        c.setStatus(status);
        c.setLocation(location);
        c.setCitizenName(citizenName);
        c.setCitizenEmail(citizenEmail);
        c.setCitizenPhone(citizenPhone);
        c.setAssignedOfficer(assignedOfficer);
        c.setResolutionNotes(resolutionNotes);
        c.setConfidenceScore(confidenceScore);
        c.setExtractedKeywords(extractedKeywords);
        c.setSlaHours(slaHours);
        c.setSlaDeadline(createdAt.plusHours(slaHours));
        c.setCreatedAt(createdAt);
        c.setUpdatedAt(updatedAt);
        c.setResolvedAt(resolvedAt);
        return c;
    }
}
