from pydantic import BaseModel ,Field
from urllib.parse import urlparse, parse_qs

class linky(BaseModel):
    link:str=Field(...,description="the Youtube video link")

   
    
    @property
    def video_id(self):
        parsed = urlparse(self.link)

        if parsed.hostname in ["youtu.be"]:
            return parsed.path[1:]

        if parsed.hostname in ["www.youtube.com", "youtube.com"]:
            return parse_qs(parsed.query)["v"][0]

        raise ValueError("Invalid YouTube link")


class questions(BaseModel):
    query:str=Field(...,description="the question you want to ask about the video")




