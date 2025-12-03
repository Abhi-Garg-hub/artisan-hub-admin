import { useState } from "react";
import { Plus, Search, Edit, Trash2, MapPin, Star, Users, Hotel as HotelIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  rooms: number;
  price: string;
  status: "active" | "inactive";
  description: string;
}

const initialHotels: Hotel[] = [
  { id: "1", name: "Heritage Palace Resort", location: "District Central", rating: 4.8, rooms: 120, price: "₹5,500/night", status: "active", description: "Luxury heritage property with traditional architecture" },
  { id: "2", name: "Craft Village Inn", location: "District North", rating: 4.5, rooms: 45, price: "₹2,800/night", status: "active", description: "Boutique hotel near artisan workshops" },
  { id: "3", name: "Riverside Retreat", location: "District East", rating: 4.6, rooms: 80, price: "₹3,500/night", status: "active", description: "Scenic property along the river" },
  { id: "4", name: "Artisan Homestay", location: "District South", rating: 4.3, rooms: 15, price: "₹1,500/night", status: "inactive", description: "Authentic local experience with artisan families" },
  { id: "5", name: "Grand Textile Hotel", location: "District West", rating: 4.7, rooms: 200, price: "₹4,200/night", status: "active", description: "Modern hotel in the textile hub" },
];

export default function Hotels() {
  const [hotels, setHotels] = useState<Hotel[]>(initialHotels);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    rating: "",
    rooms: "",
    price: "",
    description: "",
  });

  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    const newHotel: Hotel = {
      id: Date.now().toString(),
      name: formData.name,
      location: formData.location,
      rating: parseFloat(formData.rating) || 4.0,
      rooms: parseInt(formData.rooms) || 0,
      price: formData.price,
      status: "active",
      description: formData.description,
    };
    setHotels([...hotels, newHotel]);
    setFormData({ name: "", location: "", rating: "", rooms: "", price: "", description: "" });
    setIsAddOpen(false);
    toast({ title: "Hotel added successfully" });
  };

  const handleEdit = () => {
    if (!selectedHotel) return;
    setHotels(
      hotels.map((h) =>
        h.id === selectedHotel.id
          ? {
              ...h,
              name: formData.name,
              location: formData.location,
              rating: parseFloat(formData.rating) || h.rating,
              rooms: parseInt(formData.rooms) || h.rooms,
              price: formData.price,
              description: formData.description,
            }
          : h
      )
    );
    setIsEditOpen(false);
    setSelectedHotel(null);
    toast({ title: "Hotel updated successfully" });
  };

  const handleDelete = (id: string) => {
    setHotels(hotels.filter((h) => h.id !== id));
    toast({ title: "Hotel deleted successfully", variant: "destructive" });
  };

  const openEditDialog = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setFormData({
      name: hotel.name,
      location: hotel.location,
      rating: hotel.rating.toString(),
      rooms: hotel.rooms.toString(),
      price: hotel.price,
      description: hotel.description,
    });
    setIsEditOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Hotels
          </h1>
          <p className="mt-1 text-muted-foreground">
            Manage partner hotels and accommodations.
          </p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary">
              <Plus className="mr-2 h-4 w-4" />
              Add Hotel
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Hotel</DialogTitle>
              <DialogDescription>Add a new partner hotel to the platform.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Hotel Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter hotel name"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter location"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="rating">Rating</Label>
                  <Input
                    id="rating"
                    type="number"
                    step="0.1"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                    placeholder="4.5"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="rooms">Rooms</Label>
                  <Input
                    id="rooms"
                    type="number"
                    value={formData.rooms}
                    onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                    placeholder="50"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="₹3,000/night"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter hotel description"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              <Button onClick={handleAdd}>Add Hotel</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative max-w-md animate-slide-up">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search hotels..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Hotels Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredHotels.map((hotel, index) => (
          <div
            key={hotel.id}
            className="group rounded-xl bg-card p-5 shadow-soft transition-all hover:shadow-medium animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <HotelIcon className="h-6 w-6 text-primary" />
              </div>
              <Badge
                variant="outline"
                className={cn(
                  hotel.status === "active"
                    ? "bg-success/10 text-success border-success/20"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {hotel.status}
              </Badge>
            </div>

            <h3 className="mt-4 font-display text-lg font-semibold text-card-foreground">
              {hotel.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {hotel.description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {hotel.location}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Star className="h-4 w-4 text-accent" />
                {hotel.rating}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                {hotel.rooms} rooms
              </div>
              <div className="font-medium text-card-foreground">
                {hotel.price}
              </div>
            </div>

            <div className="mt-4 flex gap-2 pt-4 border-t border-border">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => openEditDialog(hotel)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(hotel.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Hotel</DialogTitle>
            <DialogDescription>Update hotel information.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Hotel Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-location">Location</Label>
              <Input
                id="edit-location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-rating">Rating</Label>
                <Input
                  id="edit-rating"
                  type="number"
                  step="0.1"
                  max="5"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-rooms">Rooms</Label>
                <Input
                  id="edit-rooms"
                  type="number"
                  value={formData.rooms}
                  onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-price">Price</Label>
                <Input
                  id="edit-price"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
