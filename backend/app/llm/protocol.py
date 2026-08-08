from typing import Protocol, TypeVar

from pydantic import BaseModel

StructuredOutput = TypeVar("StructuredOutput", bound=BaseModel)


class StructuredLLM(Protocol):
    async def generate(
        self,
        *,
        output_schema: type[StructuredOutput],
        system_prompt: str,
        user_payload: str,
    ) -> StructuredOutput: ...
