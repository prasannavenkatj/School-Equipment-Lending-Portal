namespace EquipmentLending.Api.Models
{
    public class Equipment
    {
        public int Id { get; set; }                          // Primary key
        public string Name { get; set; } = string.Empty;     // e.g., "Camera", "Microscope"
        public string Category { get; set; } = string.Empty; // e.g., "Lab", "Sports", "Music"
        public string Condition { get; set; } = "Good";      // e.g., "New", "Good", "Needs Repair"
        public int Quantity { get; set; }                    // Total available items
        public int Available { get; set; }                   // Currently available items

        public List<Request>? Requests { get; set; } = new();
    }
}
