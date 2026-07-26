import React, { useEffect, useState , startTransition } from 'react';
import { useOptimistic } from 'react';
import styled from 'styled-components'; // (Or use Tailwind CSS classes)

// --- Styled Components for Clean UI ---

const PageContainer = styled.div`
  font-family: 'Poppins', sans-serif; // (Use a modern, clean font)
  background-color: #f9fafb; // Very light grey background
  color: #1a202c; // Dark, readable text
  min-height: 100vh;
  padding: 2rem;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #4a5568; // Softer than pure black
  margin: 0;
`;

const FormSection = styled.section`
  background-color: #ffffff;
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  margin-bottom: 3rem;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }
`;

const FormTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: #2d3748;
  margin-top: 0;
  margin-bottom: 1.5rem;
`;

const InputGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #4a5568;
`;

const NameInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #f6ad55; // Accent color (e.g., orange-ish)
  }
`;

const StarRating = styled.div`
  display: flex;
  gap: 0.25rem;
  cursor: pointer;
`;

const Star = styled.span`
  font-size: 2.5rem;
  color: ${props => props.$active ? '#f6ad55' : '#cbd5e0'}; // Active accent vs inactive grey
  transition: color 0.1s ease;

  &:hover {
    color: #fbd38d; // Brighter on hover
  }
`;

const ReviewTextarea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical; // Only allow vertical resizing
  min-height: 100px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #f6ad55;
  }
`;

const CharacterCounter = styled.div`
  font-size: 0.85rem;
  color: #a0aec0;
  text-align: right;
  margin-top: 0.25rem;
`;

const SubmitButton = styled.button`
  background-color: #ed8936; // Primary Orange accent
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;

  &:hover {
    background-color: #dd6b20;
  }

  &:active {
    transform: translateY(1px); // Subtle click feedback
  }
`;

const ListSection = styled.section``;

const ListTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 1.5rem;
`;

const ReviewCard = styled.div`
  background-color: #ffffff;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  transition: border-color 0.2s;

  &:hover {
    border-color: #f6ad55;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CardReviewer = styled.div`
  font-weight: 600;
  color: #4a5568;
`;

const CardStars = styled.div`
  font-size: 1.25rem;
  color: #f6ad55;
`;

const CardText = styled.p`
  color: #1a202c;
  margin: 0;
  line-height: 1.6;
`;

const CardTime = styled.span`
  font-size: 0.85rem;
  color: #a0aec0;
  align-self: flex-end;
`;


// --- Main App Component ---

function FoodReviewApp() {
  // 1. State for Form Inputs
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0); // 0 to 5
  const [review, setReview] = useState('');

  // 2. State for the list of reviews (FRONTEND ONLY DEMO)
  // Initially empty, as your user requested to show only after submit.
  const [reviews, setReviews] = useState([]);

  const [optimisticReviews , addOptimisticReviews] = useOptimistic(reviews , (currentReviews , newReviews) => {
    return [
      newReviews , 
      ...currentReviews 
    ]
  })

  // --- Functions to handle interactions ---

  const handleStarClick = (selectedRating) => {
    setRating(selectedRating);
  };

  const handleReviewChange = (e) => {
    // Basic validation check (though submission is better)
    setReview(e.target.value.substring(0, 100)); // Cap at 100 characters in the UI
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   // -- VALIDATION ---
  //   // User requested minimum 5 characters, max 100
  //   if (rating === 0) {
  //     alert('Please select a star rating.');
  //     return;
  //   }
  //   if (review.length < 5) {
  //     alert('Your review must be at least 5 characters long.');
  //     return;
  //   }

  //   // -- Create the new review object (FRONTEND ONLY DEMO) --
  //   const newReview = {
  //     id: Date.now(), // Unique ID for local list
  //     // "Select name or if skipped it's guest" - handle this logic here:
  //     reviewer: name.trim() ? name.trim() : 'Guest',
  //     rating: rating,
  //     text: review,
  //     time: new Date().toLocaleTimeString(), // A placeholder time
  //   };

  //   // -- ADD TO LIST (LOCAL ONLY) ---
  //   // This is the specific request to add the review *and show the list*
  //   setReviews([newReview, ...reviews]); // Add to the TOP of the list for fresh look

  //   // -- Reset the form for a clean experience --
  //   setName('');
  //   setRating(0);
  //   setReview('');
  // };


  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   const response = await fetch("/api/reviews" , {
  //     method : "POST" ,

  //     credentials : "include",
  //     headers : {
  //       "Content-Type" : "application/json", 
  //     },
  //     body : JSON.stringify({
  //       name : name.trim() ? name.trim() : 'Guest', 
  //       rating ,
  //       message : review ,
  //     }),
  //   });

  //   const data = response.json();
  //   console.log(data);

  //    setName('');
  //   setRating(0);
  //   setReview('');

  // }

      const fetchReviews = async() => {
      try {
        const response = await fetch("http://localhost:3000/api/reviews" , {
          credentials : "include",

        });
  
        const data = await response.json();
        console.log("frontend data" ,  data);
  
        setReviews(data.data);
      } catch (error) {
        throw new Error ;
        console.log(error)        
      }
    }


  const handleSubmit = async (e) => {
    try {
    console.log("hello submit ")
  e.preventDefault();

  if (rating === 0) {
    alert("Please select rating");
    return;
  }

  if (review.length < 5 || review.length > 100) {
    alert("Review must be between 5 and 100 characters");
    return;
  }

  const optimisticReview = {
    id : Date.now , 
    name : name.trim() || "Guest" ,
    rating ,
    message : review ,
    pending :  true ,
  }
   startTransition(() => {
    addOptimisticReviews(optimisticReview);
   })
  

   console.log("before fetch");
    const response = await fetch("http://localhost:3000/api/reviews", {
      method: "POST",

      credentials: "include",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name: name.trim() || "Guest",
        rating,
        message: review,
      }),
    });
     console.log("after fetched ")
    const data = await response.json();
    console.log("fetched data" ,  data )

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert(data.message);

    // Refresh Reviews
    fetchReviews();

    // Reset Form
    setName("");
    setRating(0);
    setReview("");
  } catch (error) {
    console.log( "Fetch Error : ", error);
  }
};

 
  useEffect(() => {
    fetchReviews()
  } , [])


  // --- Render the UI ---

  return (
    <PageContainer>
      <Header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Example Icon/Logo */}
          <span style={{ fontSize: '2.5rem' }}>🍲</span>
          <Title>FOOD REVIEW BY AREEBA</Title>
        </div>
        {/* Simple Avatar Placeholder */}
        <div style={{ width: '40px', height: '40px', background: '#cbd5e0', borderRadius: '50%' }}></div>
      </Header>

      {/* --- INPUT FORM SECTION --- */}
      <FormSection>
        <FormTitle>ADD YOUR REVIEW</FormTitle>
        <form onSubmit={handleSubmit}>

          <InputGroup>
            <Label htmlFor="userName">Your Name (Optional)</Label>
            <NameInput
              id="userName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name... (Guest if empty)"
            />
          </InputGroup>

          <InputGroup>
            <Label>Your Rating</Label>
            <StarRating>
              {[1, 2, 3, 4, 5].map((starValue) => (
                <Star
                  key={starValue}
                  $active={starValue <= rating} // Logic: active if star value is <= chosen rating
                  onClick={() => handleStarClick(starValue)}
                >
                  ★
                </Star>
              ))}
            </StarRating>
          </InputGroup>

          <InputGroup>
            <Label htmlFor="reviewText">Your Review (5 - 100 characters)</Label>
            <ReviewTextarea
              id="reviewText"
              value={review}
              onChange={handleReviewChange}
              placeholder="Tell us what you liked..."
              minLength={5}
              maxLength={100}
            />
            <CharacterCounter>
              Character Count: {review.length}/100
            </CharacterCounter>
          </InputGroup>

          <SubmitButton type="submit">SUBMIT REVIEW</SubmitButton>
        </form>
      </FormSection>


      {/* --- REVIEW LIST SECTION --- */}
      {/* Show this only if reviews exist */}
      {reviews.length > 0 && (
        <ListSection>
          <ListTitle>RECENT REVIEWS</ListTitle>

          {/* Map through the local reviews array to create cards */}
          {optimisticReviews.map((rev , index) => (
            <ReviewCard key={index}>
              <CardHeader>
                <CardStars>
                  {/* Generate stars based on rating */}
                  {Array.from({ length: rev.rating }).map((_, i) => <span key={i}>★</span>)}
                  {Array.from({ length: 5 - rev.rating }).map((_, i) => <span key={rev.rating + i} style={{ color: '#cbd5e0' }}>☆</span>)}
                </CardStars>
                <CardReviewer>by {rev.name}</CardReviewer>
              </CardHeader>
              <CardText>"{rev.message}"</CardText>
              <CardTime>JUST NOW</CardTime>
            </ReviewCard>
          ))}
        </ListSection>
      )}

      {/* Clean simple footer */}
      <footer style={{ marginTop: '4rem', textAlign: 'center', color: '#a0aec0', fontSize: '0.9rem' }}>
        &copy; 2024 Areeba's Kitchen. Minimal design for great taste.
      </footer>
    </PageContainer>
  );
}

export default FoodReviewApp;