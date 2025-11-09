using System.ComponentModel.DataAnnotations.Schema;

namespace EquipmentLending.Api.Models
{
    public class Request
    {
        public int Id { get; set; }                         // Primary key
        public int UserId { get; set; }                     // Foreign key to User
        public int EquipmentId { get; set; }                // Foreign key to Equipment
        public DateTime RequestDate { get; set; } = DateTime.Now;
        public DateTime? ReturnDate { get; set; }           // When the item was returned
        public string Status { get; set; } = "Pending";     // "Pending", "Approved", "Rejected", "Returned"

        // Navigation properties
        [ForeignKey("UserId")]
        public User? User { get; set; }

        [ForeignKey("EquipmentId")]
        public Equipment? Equipment { get; set; }
    }
}
