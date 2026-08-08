from collections.abc import Callable

from app.llm.protocol import StructuredOutput


class SyntheticLLM:
    def __init__(self, factory: Callable[[type[StructuredOutput], str], StructuredOutput]):
        self._factory = factory

    async def generate(
        self, *, output_schema: type[StructuredOutput], system_prompt: str, user_payload: str
    ) -> StructuredOutput:
        del system_prompt
        return self._factory(output_schema, user_payload)
